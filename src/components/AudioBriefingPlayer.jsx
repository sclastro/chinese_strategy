import { useState, useRef, useEffect, useCallback } from 'react';
import { AUDIO_BRIEFINGS } from '../data/audioBriefings';
import { assetUrl } from '../utils/assetUrl';
import {
  AUDIO_SPEED_OPTIONS,
  getSavedPlaybackRate,
  savePlaybackRate,
} from '../utils/audioPlaybackPrefs';
import {
  onStopCantoneseAudio,
  stopCantoneseAudio,
} from '../utils/cantoneseAudio';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

export function AudioBriefingPlayer({ chapterId, chapterTitle }) {
  const briefing = AUDIO_BRIEFINGS[chapterId];
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(() => getSavedPlaybackRate());
  const [showTranscript, setShowTranscript] = useState(false);
  const [hasError, setHasError] = useState(false);

  const pausePlayer = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const unsub = onStopCantoneseAudio(pausePlayer);
    return unsub;
  }, [pausePlayer]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = playbackRate;
      if ('preservesPitch' in audio) audio.preservesPitch = true;
    }
  }, [playbackRate, chapterId]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [chapterId]);

  if (!briefing) return null;

  const audioSrc = assetUrl(`audio/${briefing.audioId}.mp3`);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    // Stop any short glossary/quote voiceover before playing the 40s briefing
    stopCantoneseAudio(true);
    setHasError(false);
    audio.playbackRate = playbackRate;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
        setHasError(true);
      });
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const next = Number(e.target.value);
    setCurrentTime(next);
    if (audio && Number.isFinite(next)) {
      audio.currentTime = next;
    }
  };

  const handleSelectRate = (nextRate) => {
    setPlaybackRate(nextRate);
    savePlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
      if ('preservesPitch' in audioRef.current) audioRef.current.preservesPitch = true;
    }
  };

  return (
    <section
      className="ornate-card ornate-corners briefing-card"
      aria-label={`${chapterTitle} 40秒香港粵語典雅導讀`}
    >
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          el.playbackRate = playbackRate;
          if ('preservesPitch' in el) el.preservesPitch = true;
          const d = el.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime || 0);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          if (audioRef.current) audioRef.current.currentTime = 0;
        }}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      <div className="briefing-top">
        <div className="briefing-heading-group">
          <span className="seal-solid briefing-seal">聽書</span>
          <div>
            <div className="briefing-title">40 秒香港粵語典雅導讀</div>
            <div className="briefing-sub">
              優雅書面語・香港粵語朗讀 · 通勤／靜心一按即聽
            </div>
          </div>
        </div>

        <div className="briefing-top-actions">
          <button
            type="button"
            id="btn-briefing-transcript"
            className={`briefing-chip-btn ${showTranscript ? 'active' : ''}`}
            onClick={() => setShowTranscript((v) => !v)}
            aria-expanded={showTranscript}
          >
            {showTranscript ? '收起文字稿' : '展開文字稿'}
          </button>
        </div>
      </div>

      <div className="briefing-controls">
        <button
          type="button"
          id="btn-briefing-play"
          className={`briefing-play-btn ${isPlaying ? 'playing' : ''}`}
          onClick={handleTogglePlay}
          aria-label={isPlaying ? '暫停 40 秒粵語導讀' : '播放 40 秒粵語導讀'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M8 5.14v14l11-7-11-7z" fill="currentColor" />
            </svg>
          )}
        </button>

        <div className="briefing-progress-wrap">
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 40}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            className="briefing-range"
            style={{ '--progress': `${progressPct}%` }}
            aria-label="粵語典雅導讀播放進度"
          />
          <div className="briefing-time-row">
            <span>{formatTime(currentTime)}</span>
            <span>{duration > 0 ? formatTime(duration) : '約 0:40'}</span>
          </div>
        </div>
      </div>

      <div className="audio-speed-bar briefing-speed-bar" role="group" aria-label="播放速度調整">
        <span className="audio-speed-label">語速</span>
        <div className="audio-speed-pills">
          {AUDIO_SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.rate}
              type="button"
              className={`audio-speed-pill ${playbackRate === opt.rate ? 'active' : ''}`}
              onClick={() => handleSelectRate(opt.rate)}
              aria-pressed={playbackRate === opt.rate}
              title={`${opt.label}（${opt.desc}）`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {hasError && (
        <p className="briefing-error">
          音檔暫時無法載入，歡迎展開下方文字稿先閱覽粵語典雅導讀。
        </p>
      )}

      {showTranscript && (
        <div className="briefing-transcript" id="briefing-transcript-panel">
          <div className="briefing-transcript-label">香港粵語典雅導讀稿</div>
          <p className="briefing-transcript-text">{briefing.script}</p>
        </div>
      )}
    </section>
  );
}
