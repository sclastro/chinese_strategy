// Shared playback speed options & localStorage persistence for 40s Cantonese audio guides.

export const AUDIO_SPEED_OPTIONS = [
  { rate: 0.75, label: '0.75×', desc: '慢讀' },
  { rate: 0.9, label: '0.9×', desc: '舒緩' },
  { rate: 1, label: '1.0×', desc: '標準' },
  { rate: 1.25, label: '1.25×', desc: '明快' },
  { rate: 1.5, label: '1.5×', desc: '速聽' },
  { rate: 1.75, label: '1.75×', desc: '極速' },
];

const RATE_STORAGE_KEY = 'chinese_strategy_audio_rate_v1';

export function getSavedPlaybackRate() {
  try {
    const raw = window.localStorage.getItem(RATE_STORAGE_KEY);
    const parsed = Number(raw);
    if (AUDIO_SPEED_OPTIONS.some((opt) => opt.rate === parsed)) {
      return parsed;
    }
  } catch {
    // Ignore storage access errors in private/restricted browsing modes.
  }
  return 1;
}

export function savePlaybackRate(rate) {
  try {
    window.localStorage.setItem(RATE_STORAGE_KEY, String(rate));
  } catch {
    // Ignore storage write errors.
  }
}
