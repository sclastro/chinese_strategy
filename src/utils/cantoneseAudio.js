// Hong Kong Cantonese Audio Engine
// Plays pre-generated studio zh-HK Neural MP3 clips with automatic Web Speech API fallback.

import { assetUrl } from './assetUrl';

let activeAudio = null;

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

export function stopCantoneseAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function playCantoneseAudio({
  audioId,
  ttsFallbackText,
  onStart,
  onEnd,
}) {
  stopCantoneseAudio();

  const finish = () => {
    activeAudio = null;
    if (onEnd) onEnd();
  };

  if (audioId) {
    const src = assetUrl(`audio/${audioId}.mp3`);
    const audio = new Audio(src);
    activeAudio = audio;

    audio.onended = finish;
    audio.onerror = () => {
      activeAudio = null;
      speakWithWebSpeech(ttsFallbackText, onStart, finish);
    };

    if (onStart) onStart('studio');
    audio.play().catch(() => {
      activeAudio = null;
      speakWithWebSpeech(ttsFallbackText, onStart, finish);
    });
    return;
  }

  speakWithWebSpeech(ttsFallbackText, onStart, finish);
}

function speakWithWebSpeech(text, onStart, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
    if (onEnd) onEnd();
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-HK';
  utter.rate = 0.86;
  const voice = findCantoneseVoice();
  if (voice) utter.voice = voice;

  utter.onend = onEnd;
  utter.onerror = onEnd;

  if (onStart) onStart('webspeech');
  window.speechSynthesis.speak(utter);
}
