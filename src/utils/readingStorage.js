// LocalStorage helper for bookmarks, read progress, and private reflection notes

const STORAGE_KEY = 'chinese-strategy-reading-state-v1';

const DEFAULT_STATE = {
  bookmarks: [],
  readIds: [],
  notes: {},
};

export function loadReadingState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      readIds: Array.isArray(parsed.readIds) ? parsed.readIds : [],
      notes:
        parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveReadingState(next) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
