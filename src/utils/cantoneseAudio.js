// Hong Kong Cantonese Audio Engine
// Plays pre-generated studio zh-HK Neural MP3 clips with safe Web Speech API fallback.

import { assetUrl } from './assetUrl';

let activeAudio = null;
let activeFinishCallback = null;
let playbackToken = 0;
const externalStopListeners = new Set();

export function onStopCantoneseAudio(listener) {
  externalStopListeners.add(listener);
  return () => externalStopListeners.delete(listener);
}

function findCantoneseVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const lower = (v) => `${v.lang || ''} ${v.name || ''}`.toLowerCase();
  return (
    voices.find((v) => lower(v).includes('zh-hk') || lower(v).includes('zh_hk')) ||
    voices.find((v) => /yue|cantonese|sinji|hiugaai|hiumaan|wanlung/i.test(lower(v))) ||
    voices.find((v) => lower(v).includes('zh-tw')) ||
    null
  );
}

export function stopCantoneseAudio(skipExternal = false) {
  playbackToken += 1;
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeFinishCallback) {
    const cb = activeFinishCallback;
    activeFinishCallback = null;
    try {
      cb();
    } catch {
      // Ignore callback errors
    }
  }
  if (!skipExternal) {
    externalStopListeners.forEach((fn) => {
      try {
        fn();
      } catch {
        // Ignore listener errors
      }
    });
  }
}

export function playCantoneseAudio({
  audioId,
  ttsFallbackText,
  onStart,
  onEnd,
}) {
  stopCantoneseAudio();
  const token = playbackToken;
  activeFinishCallback = onEnd || null;

  const finish = () => {
    if (token !== playbackToken) return;
    activeAudio = null;
    activeFinishCallback = null;
    if (onEnd) onEnd();
  };

  if (audioId) {
    const src = assetUrl(`audio/${audioId}.mp3`);
    const audio = new Audio(src);
    activeAudio = audio;
    let fellBack = false;

    const triggerFallback = () => {
      // Never fall back if user intentionally stopped, switched clips, or already fell back
      if (token !== playbackToken || activeAudio !== audio || fellBack) return;
      fellBack = true;
      audio.onended = null;
      audio.onerror = null;
      activeAudio = null;
      speakWithWebSpeech(ttsFallbackText, token, onStart, finish);
    };

    audio.onended = finish;
    audio.onerror = triggerFallback;

    if (onStart) onStart('studio');
    audio.play().catch((err) => {
      if (err && err.name === 'AbortError') return;
      triggerFallback();
    });
    return;
  }

  speakWithWebSpeech(ttsFallbackText, token, onStart, finish);
}

function speakWithWebSpeech(text, token, onStart, onEnd) {
  if (
    token !== playbackToken ||
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    !text
  ) {
    if (onEnd) onEnd();
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-HK';
  utter.rate = 0.86;
  const voice = findCantoneseVoice();
  if (voice) utter.voice = voice;

  const done = () => {
    if (token !== playbackToken) return;
    if (onEnd) onEnd();
  };

  utter.onend = done;
  utter.onerror = done;

  if (onStart) onStart('webspeech');
  window.speechSynthesis.speak(utter);
}
