import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { CHAPTERS } from '../data/chapters';
import { THIRTY_SIX_CARDS } from '../data/thirtySix';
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
import { SpeakerIcon } from './SpeakerButton';

const BOOK_ORDER = [
  { id: 'guiguzi', label: '鬼谷子', fullTitle: '《鬼谷子》' },
  { id: 'liutao', label: '六韜', fullTitle: '《六韜》' },
  { id: 'sunzi', label: '孫子兵法', fullTitle: '《孫子兵法》' },
  { id: 'zhanguoce', label: '戰國策・韓非子', fullTitle: '《戰國策・韓非子》' },
  { id: 'xiuxin', label: '道德經・曾國藩', fullTitle: '《道德經・曾國藩家書》' },
  { id: 'yijing', label: '易經・易傳', fullTitle: '《易經・易傳》' },
  { id: 'shijian', label: '史記・資治通鑑', fullTitle: '《史記・資治通鑑》' },
  { id: 'thirtysix', label: '三十六計', fullTitle: '《三十六計》' },
];

const BOOK_LABEL_MAP = Object.fromEntries(BOOK_ORDER.map((b) => [b.id, b.fullTitle]));

function isTrickyPronunciation(word, homophone, meaning) {
  if (homophone && word && homophone.replace(/[，、。！？\s]/g, '') !== word.replace(/[，、。！？\s]/g, '')) {
    return true;
  }
  return /切勿|不讀|正音|同「|勿誤讀/.test(meaning || '');
}

function buildGlossaryEntries() {
  const seen = new Set();
  const list = [];

  list.push(
    {
      key: 'book-guiguzi',
      word: '鬼谷子',
      audioId: 'guiguzi',
      jyutping: 'gwai2 guk1 zi2',
      homophone: '鬼谷子',
      tts: '鬼谷子',
      meaning:
        '戰國縱橫家鼻祖王詡，因隱居雲夢山鬼谷而得號，門下出蘇秦、張儀等縱橫名士，精於遊說揣摩之道。',
      bookId: 'guiguzi',
      bookLabel: '鬼谷子',
      chapterId: 'baihe',
      chapterTitle: '典籍書名',
      isTricky: false,
    },
    {
      key: 'book-liutao',
      word: '六韜',
      audioId: 'liutao',
      jyutping: 'luk6 tou1',
      homophone: '六滔',
      tts: '六滔',
      meaning:
        '「韜」原指藏劍之袋，引申為用兵謀略與治世大法；分文、武、龍、虎、豹、犬六卷，故名《六韜》。',
      bookId: 'liutao',
      bookLabel: '六韜',
      chapterId: 'wenshi',
      chapterTitle: '典籍書名',
      isTricky: true,
    }
  );
  seen.add('liutao');
  seen.add('guiguzi');

  CHAPTERS.forEach((ch) => {
    const ta = ch.titleAudio;
    if (ta && !seen.has(ta.audioId)) {
      seen.add(ta.audioId);
      const meaning = `${ch.title}篇核心概念：${ch.tagline}。`;
      list.push({
        key: `title-${ch.id}`,
        word: ta.word,
        audioId: ta.audioId,
        jyutping: ta.jyutping,
        homophone: ta.homophone,
        tts: ta.tts,
        meaning,
        bookId: ch.bookId,
        bookLabel: ch.book.split(' · ')[0],
        chapterId: ch.id,
        chapterTitle: ch.title,
        isTricky: isTrickyPronunciation(ta.word, ta.homophone, meaning),
      });
    }

    Object.entries(ch.glossary || {}).forEach(([gKey, g]) => {
      if (seen.has(g.audioId)) return;
      seen.add(g.audioId);
      list.push({
        key: `${ch.id}-${gKey}`,
        word: g.word,
        audioId: g.audioId,
        jyutping: g.jyutping,
        homophone: g.homophone,
        tts: g.tts,
        meaning: g.meaning,
        bookId: ch.bookId,
        bookLabel: ch.book.split(' · ')[0],
        chapterId: ch.id,
        chapterTitle: ch.title,
        isTricky: isTrickyPronunciation(g.word, g.homophone, g.meaning),
      });
    });
  });

  THIRTY_SIX_CARDS.forEach((s) => {
    if (seen.has(s.audioId)) return;
    seen.add(s.audioId);
    const meaning = `${s.number}（${s.category}）：${s.essence}`;
    list.push({
      key: `strat-${s.id}`,
      word: s.name,
      audioId: s.audioId,
      jyutping: s.jyutping,
      homophone: s.homophone,
      tts: s.name,
      meaning,
      bookId: 'thirtysix',
      bookLabel: '三十六計',
      chapterId: s.linkedChapterId,
      chapterTitle: s.category,
      isTricky: isTrickyPronunciation(s.name, s.homophone, meaning),
    });
  });

  return list;
}

export const GLOSSARY_COUNT = buildGlossaryEntries().length;

function formatSec(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const t = Math.floor(sec);
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function GlossaryView({
  initialTab = 'lexicon',
  onTabChange,
  speakingId,
  onSpeak,
  onNavigate,
}) {
  const hubTab = initialTab;
  const [bookFilter, setBookFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [onlyTricky, setOnlyTricky] = useState(false);
  const [viewMode, setViewMode] = useState('compact'); // 'compact' | 'cards'
  const [expandedKeys, setExpandedKeys] = useState({});
  const [collapsedBooks, setCollapsedBooks] = useState({});

  // Audio directory inline player state (continuous playback + 6-level speed)
  const audioRef = useRef(null);
  const cardRefs = useRef({});
  const [activeAudioId, setActiveAudioId] = useState(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [openScriptId, setOpenScriptId] = useState(null);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(() => getSavedPlaybackRate());

  const activeAudioIdRef = useRef(null);
  const playlistRef = useRef([]);
  const playingQueueRef = useRef([]);
  const autoAdvanceRef = useRef(true);
  const playbackRateRef = useRef(playbackRate);
  const openScriptIdRef = useRef(null);
  const playTrackRef = useRef(null);

  const allEntries = useMemo(() => buildGlossaryEntries(), []);

  const stopDirectoryAudio = useCallback(() => {
    const a = audioRef.current;
    if (a && !a.paused) a.pause();
    setIsAudioPlaying(false);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-audio-mini-player', Boolean(activeAudioId));
    return () => {
      document.body.classList.remove('has-audio-mini-player');
    };
  }, [activeAudioId]);

  useEffect(() => {
    const unsub = onStopCantoneseAudio(stopDirectoryAudio);
    return () => {
      unsub();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, [stopDirectoryAudio]);

  // Exact per-book counts for lexicon & 40s audio guides
  const lexiconCounts = useMemo(() => {
    const counts = { all: allEntries.length, tricky: 0 };
    allEntries.forEach((e) => {
      counts[e.bookId] = (counts[e.bookId] || 0) + 1;
      if (e.isTricky) counts.tricky += 1;
    });
    return counts;
  }, [allEntries]);

  const audioBookCounts = useMemo(() => {
    const counts = { all: CHAPTERS.length };
    CHAPTERS.forEach((c) => {
      counts[c.bookId] = (counts[c.bookId] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredLexicon = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (bookFilter !== 'all' && e.bookId !== bookFilter) return false;
      if (onlyTricky && !e.isTricky) return false;
      if (!q) return true;
      return `${e.word} ${e.jyutping} ${e.homophone} ${e.meaning} ${e.chapterTitle} ${e.bookLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [allEntries, bookFilter, onlyTricky, query]);

  // Group lexicon cleanly: Book -> Chapter -> Entries
  const groupedLexicon = useMemo(() => {
    const byBook = new Map();
    BOOK_ORDER.forEach((b) => byBook.set(b.id, new Map()));

    filteredLexicon.forEach((item) => {
      if (!byBook.has(item.bookId)) byBook.set(item.bookId, new Map());
      const chapMap = byBook.get(item.bookId);
      const chapKey = `${item.chapterId}::${item.chapterTitle}`;
      if (!chapMap.has(chapKey)) {
        chapMap.set(chapKey, {
          chapterId: item.chapterId,
          chapterTitle: item.chapterTitle,
          items: [],
        });
      }
      chapMap.get(chapKey).items.push(item);
    });

    const result = [];
    BOOK_ORDER.forEach((b) => {
      const chapMap = byBook.get(b.id);
      if (!chapMap || chapMap.size === 0) return;
      const chapters = Array.from(chapMap.values());
      const total = chapters.reduce((acc, c) => acc + c.items.length, 0);
      result.push({
        bookId: b.id,
        label: b.label,
        fullTitle: b.fullTitle,
        total,
        chapters,
      });
    });
    return result;
  }, [filteredLexicon]);

  // Audio directory filtered & grouped by book
  const groupedAudioChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CHAPTERS.filter((ch) => {
      if (bookFilter !== 'all' && bookFilter !== 'thirtysix' && ch.bookId !== bookFilter) {
        return false;
      }
      if (!q) return true;
      const script = AUDIO_BRIEFINGS[ch.id]?.script || '';
      return `${ch.title} ${ch.book} ${ch.tagline} ${script}`.toLowerCase().includes(q);
    });

    const groups = [];
    BOOK_ORDER.filter((b) => b.id !== 'thirtysix').forEach((b) => {
      const items = list.filter((ch) => ch.bookId === b.id);
      if (items.length > 0) {
        groups.push({ bookId: b.id, fullTitle: b.fullTitle, items });
      }
    });
    return groups;
  }, [bookFilter, query]);

  const flatAudioPlaylist = useMemo(
    () => groupedAudioChapters.flatMap((g) => g.items),
    [groupedAudioChapters]
  );

  const totalFilteredAudio = flatAudioPlaylist.length;

  // Sync refs inside effect so audio event listeners always see latest state without mutating refs during render
  useEffect(() => {
    activeAudioIdRef.current = activeAudioId;
    playlistRef.current = flatAudioPlaylist;
    autoAdvanceRef.current = autoAdvance;
    playbackRateRef.current = playbackRate;
    openScriptIdRef.current = openScriptId;
  }, [activeAudioId, flatAudioPlaylist, autoAdvance, playbackRate, openScriptId]);

  const activeTrackIndex = useMemo(
    () => flatAudioPlaylist.findIndex((ch) => ch.id === activeAudioId),
    [flatAudioPlaylist, activeAudioId]
  );

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  const toggleExpandItem = (key) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBookCollapse = (bId) => {
    setCollapsedBooks((prev) => ({ ...prev, [bId]: !prev[bId] }));
  };

  const handleCollapseAllToggle = () => {
    const allCollapsed =
      groupedLexicon.length > 0 && groupedLexicon.every((g) => collapsedBooks[g.bookId]);
    if (allCollapsed) {
      setCollapsedBooks({});
    } else {
      const next = {};
      groupedLexicon.forEach((g) => {
        next[g.bookId] = true;
      });
      setCollapsedBooks(next);
    }
  };

  const getEffectiveQueue = useCallback((currId) => {
    const visible = playlistRef.current;
    if (visible.some((item) => item.id === currId)) {
      return visible;
    }
    const snapshot = playingQueueRef.current;
    if (snapshot.some((item) => item.id === currId)) {
      return snapshot;
    }
    return CHAPTERS;
  }, []);

  const playDirectoryTrack = useCallback(
    (chapterId, options = {}) => {
      const { autoScroll = false, followScript = false } = options;
      const briefing = AUDIO_BRIEFINGS[chapterId];
      if (!briefing) return;

      // Snapshot visible playlist when starting a track that belongs to it
      if (playlistRef.current.some((item) => item.id === chapterId)) {
        playingQueueRef.current = playlistRef.current;
      } else if (playingQueueRef.current.length === 0) {
        playingQueueRef.current = CHAPTERS;
      }

      let audio = audioRef.current;
      if (!audio) {
        audio = new Audio();
        audioRef.current = audio;
        audio.addEventListener('timeupdate', () => setAudioTime(audio.currentTime || 0));
        audio.addEventListener('loadedmetadata', () => {
          audio.playbackRate = playbackRateRef.current;
          if ('preservesPitch' in audio) audio.preservesPitch = true;
          if (Number.isFinite(audio.duration)) setAudioDuration(audio.duration);
        });
        audio.addEventListener('playing', () => {
          audio.playbackRate = playbackRateRef.current;
          if ('preservesPitch' in audio) audio.preservesPitch = true;
        });
        audio.addEventListener('ended', () => {
          const currId = activeAudioIdRef.current;
          const list = getEffectiveQueue(currId);
          const idx = list.findIndex((item) => item.id === currId);
          if (autoAdvanceRef.current && idx >= 0 && idx + 1 < list.length) {
            const nextChapter = list[idx + 1];
            const wasScriptOpen = openScriptIdRef.current === currId;
            playTrackRef.current?.(nextChapter.id, {
              autoScroll: true,
              followScript: wasScriptOpen,
            });
            return;
          }
          setIsAudioPlaying(false);
          setAudioTime(0);
        });
      }

      stopCantoneseAudio(true);
      activeAudioIdRef.current = chapterId;
      setActiveAudioId(chapterId);
      setAudioTime(0);
      setAudioDuration(0);
      if (followScript) {
        setOpenScriptId(chapterId);
      }

      audio.src = assetUrl(`audio/${briefing.audioId}.mp3`);
      audio.playbackRate = playbackRateRef.current;
      if ('preservesPitch' in audio) audio.preservesPitch = true;

      const chObj = CHAPTERS.find((c) => c.id === chapterId);
      if ('mediaSession' in navigator && chObj) {
        try {
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: chObj.title,
            artist: '華夏策略學 · 40秒香港粵語典雅導讀',
            album: chObj.book,
          });
          navigator.mediaSession.setActionHandler('previoustrack', () => {
            const currId = activeAudioIdRef.current;
            const list = getEffectiveQueue(currId);
            const i = list.findIndex((item) => item.id === currId);
            if (i > 0) playTrackRef.current?.(list[i - 1].id, { autoScroll: true });
          });
          navigator.mediaSession.setActionHandler('nexttrack', () => {
            const currId = activeAudioIdRef.current;
            const list = getEffectiveQueue(currId);
            const i = list.findIndex((item) => item.id === currId);
            if (i >= 0 && i + 1 < list.length) {
              playTrackRef.current?.(list[i + 1].id, { autoScroll: true });
            }
          });
        } catch {
          // Ignore MediaSession errors on unsupported browsers.
        }
      }

      if (autoScroll && cardRefs.current[chapterId]) {
        cardRefs.current[chapterId].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }

      audio
        .play()
        .then(() => {
          audio.playbackRate = playbackRateRef.current;
          setIsAudioPlaying(true);
        })
        .catch(() => setIsAudioPlaying(false));
    },
    [getEffectiveQueue]
  );

  useEffect(() => {
    playTrackRef.current = playDirectoryTrack;
  }, [playDirectoryTrack]);

  const handleToggleDirectoryAudio = (chapterId) => {
    const audio = audioRef.current;
    if (activeAudioId === chapterId && audio) {
      if (isAudioPlaying) {
        audio.pause();
        setIsAudioPlaying(false);
      } else {
        stopCantoneseAudio(true);
        audio.playbackRate = playbackRateRef.current;
        if ('preservesPitch' in audio) audio.preservesPitch = true;
        audio
          .play()
          .then(() => setIsAudioPlaying(true))
          .catch(() => setIsAudioPlaying(false));
      }
      return;
    }
    playDirectoryTrack(chapterId);
  };

  const handleCloseMiniPlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsAudioPlaying(false);
    setActiveAudioId(null);
    setAudioTime(0);
    setAudioDuration(0);
  };

  const handleSeekDirectoryAudio = (e) => {
    const next = Number(e.target.value);
    setAudioTime(next);
    if (audioRef.current && Number.isFinite(next)) {
      audioRef.current.currentTime = next;
    }
  };

  const handleSelectDirectoryRate = (nextRate) => {
    setPlaybackRate(nextRate);
    playbackRateRef.current = nextRate;
    savePlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
      if ('preservesPitch' in audioRef.current) audioRef.current.preservesPitch = true;
    }
  };

  const handleCycleMiniRate = () => {
    const currIdx = AUDIO_SPEED_OPTIONS.findIndex((o) => o.rate === playbackRate);
    const nextOpt = AUDIO_SPEED_OPTIONS[(currIdx + 1) % AUDIO_SPEED_OPTIONS.length];
    handleSelectDirectoryRate(nextOpt.rate);
  };

  const handleSkipRelative = (delta) => {
    const queue = activeAudioId ? getEffectiveQueue(activeAudioId) : flatAudioPlaylist;
    if (queue.length === 0) return;
    const currIdx = queue.findIndex((ch) => ch.id === activeAudioId);
    const targetIdx = currIdx < 0 ? 0 : currIdx + delta;
    if (targetIdx >= 0 && targetIdx < queue.length) {
      const wasScriptOpen = openScriptId === activeAudioId;
      playDirectoryTrack(queue[targetIdx].id, {
        autoScroll: true,
        followScript: wasScriptOpen,
      });
    }
  };

  const handleStartPlaylistFromTop = () => {
    if (flatAudioPlaylist.length === 0) return;
    setAutoAdvance(true);
    autoAdvanceRef.current = true;
    playDirectoryTrack(flatAudioPlaylist[0].id, { autoScroll: true });
  };

  const handleSwitchHubTab = (nextTab) => {
    if (onTabChange) onTabChange(nextTab);
    if (nextTab === 'audio' && bookFilter === 'thirtysix') {
      setBookFilter('all');
    }
  };

  const activeAudioChapter = useMemo(
    () => (activeAudioId ? CHAPTERS.find((c) => c.id === activeAudioId) || null : null),
    [activeAudioId]
  );

  const allBooksCollapsed =
    groupedLexicon.length > 0 && groupedLexicon.every((g) => collapsedBooks[g.bookId]);

  const activeBookTabs =
    hubTab === 'lexicon'
      ? [
          { id: 'all', label: '全部', count: lexiconCounts.all },
          ...BOOK_ORDER.map((b) => ({
            id: b.id,
            label: b.label,
            count: lexiconCounts[b.id] || 0,
          })),
        ]
      : [
          { id: 'all', label: '全部', count: audioBookCounts.all },
          ...BOOK_ORDER.filter((b) => b.id !== 'thirtysix').map((b) => ({
            id: b.id,
            label: b.label,
            count: audioBookCounts[b.id] || 0,
          })),
        ];

  return (
    <section className="subpage-wrap fade-up" aria-labelledby="glossary-heading">
      <div className="article-topbar">
        <a href="#/" className="back-btn" onClick={(e) => handleLink(e, '#/')}>
          ← 返回首頁總覽
        </a>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          {allEntries.length} 組粵音正音 · {CHAPTERS.length} 篇 40 秒典雅聽書
        </span>
      </div>

      {/* Dual-mode Audio Hub Switcher */}
      <div className="toolkit-switch-bar" role="tablist" aria-label="粵音書閣功能切換">
        <button
          type="button"
          role="tab"
          id="tab-glossary-lexicon"
          aria-selected={hubTab === 'lexicon'}
          className={`toolkit-switch-btn ${hubTab === 'lexicon' ? 'active' : ''}`}
          onClick={() => handleSwitchHubTab('lexicon')}
        >
          <span className="seal-solid toolkit-mini-seal">正音</span>
          <span>古籍難字粵音詞典（{allEntries.length} 組）</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-glossary-audio"
          aria-selected={hubTab === 'audio'}
          className={`toolkit-switch-btn ${hubTab === 'audio' ? 'active' : ''}`}
          onClick={() => handleSwitchHubTab('audio')}
        >
          <span className="seal-outline toolkit-mini-seal">聽書</span>
          <span>40 秒粵語典雅聽書目錄（{CHAPTERS.length} 篇）</span>
        </button>
      </div>

      <div className="ornate-frame ornate-corners glossary-hero">
        <div className="eyebrow" style={{ marginBottom: '10px' }}>
          <span className="eyebrow-line" />
          <span>
            {hubTab === 'lexicon'
              ? 'CANTONESE CLASSICAL LEXICON · 按書按篇檢索正音'
              : 'LITERARY CANTONESE AUDIO ARCHIVE · 全站典雅聽書總錄'}
          </span>
        </div>
        <h1 id="glossary-heading" className="article-title" style={{ marginBottom: '10px' }}>
          {hubTab === 'lexicon'
            ? '古籍難字・香港粵語發音詞典'
            : '40 秒香港粵語典雅聽書目錄'}
        </h1>
        <p style={{ margin: '0 0 18px', fontSize: '0.94rem', color: 'var(--ink-secondary)', maxWidth: '720px' }}>
          {hubTab === 'lexicon'
            ? '依八部古典典籍與篇章系統歸類，每部書均標明詞條實數；預設「精簡速覽列」助你一眼掃視粵拼與近音，點選任一行即可展開詳細釋義，亦可一鍵篩選「必考易錯正音」。'
            : `全站 ${CHAPTERS.length} 篇策論皆以優雅正體書面語配標準香港粵語錄製，每篇約 40 秒。無須逐篇翻頁，可在此按八部典籍隨時點聽，並同步展開典雅導讀文字稿。`}
        </p>

        {/* Search + Quick Controls */}
        <div className="glossary-toolbar">
          <div className="search-row" style={{ marginBottom: 0, flex: '1 1 260px' }}>
            <input
              type="text"
              id="glossary-search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                hubTab === 'lexicon'
                  ? '搜尋古字、粵拼或近音：如「圯上」「范蠡」「否泰」「裒多」「pei2」…'
                  : '搜尋聽書篇名、典籍或核心關鍵詞：如「乾卦」「將相和」「上善若水」…'
              }
              aria-label={hubTab === 'lexicon' ? '搜尋古籍難字粵語發音' : '搜尋 40 秒典雅聽書'}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="清除搜尋"
              >
                ×
              </button>
            )}
          </div>

          {hubTab === 'lexicon' && (
            <div className="glossary-mode-controls">
              <button
                type="button"
                id="btn-filter-tricky"
                className={`glossary-toggle-btn ${onlyTricky ? 'active-vermilion' : ''}`}
                onClick={() => setOnlyTricky((v) => !v)}
                aria-pressed={onlyTricky}
              >
                ★ 必考易錯正音（{lexiconCounts.tricky}）
              </button>

              <div className="view-mode-switch" role="group" aria-label="切換顯示模式">
                <button
                  type="button"
                  id="btn-view-compact"
                  className={`view-mode-btn ${viewMode === 'compact' ? 'active' : ''}`}
                  onClick={() => setViewMode('compact')}
                >
                  精簡速覽
                </button>
                <button
                  type="button"
                  id="btn-view-cards"
                  className={`view-mode-btn ${viewMode === 'cards' ? 'active' : ''}`}
                  onClick={() => setViewMode('cards')}
                >
                  詳細卡片
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Eight Classics Book Distribution Strip (with exact counts per book!) */}
        <div className="glossary-book-strip" role="group" aria-label="依典籍篩選（附每部數量）">
          {activeBookTabs.map((b) => (
            <button
              key={b.id}
              type="button"
              id={`btn-gloss-book-${b.id}`}
              className={`glossary-book-chip ${bookFilter === b.id ? 'active' : ''}`}
              onClick={() => setBookFilter(b.id)}
            >
              <span>{b.label}</span>
              <span className="glossary-chip-count">{b.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ================= TAB 1: LEXICON VIEW ================= */}
      {hubTab === 'lexicon' ? (
        <>
          <div className="glossary-status-bar">
            <span className="glossary-status-text">
              目前顯示 <strong>{filteredLexicon.length}</strong> 組詞條
              {bookFilter !== 'all' && ` · ${BOOK_LABEL_MAP[bookFilter] || ''}`}
              {onlyTricky && ' · 僅顯示必考易錯正音'}
            </span>
            {groupedLexicon.length > 1 && (
              <button
                type="button"
                id="btn-toggle-all-books"
                className="glossary-collapse-all-btn"
                onClick={handleCollapseAllToggle}
              >
                {allBooksCollapsed ? '展開全部典籍 ▾' : '收合全部典籍 ▴'}
              </button>
            )}
          </div>

          {groupedLexicon.length === 0 ? (
            <div
              className="ornate-card"
              style={{ padding: '40px', textAlign: 'center', color: 'var(--ink-muted)', marginTop: '16px' }}
            >
              找不到符合條件的古籍難字，請調整搜尋字詞或取消篩選。
            </div>
          ) : (
            <div className="glossary-book-sections">
              {groupedLexicon.map((bookGroup) => {
                const isCollapsed = !!collapsedBooks[bookGroup.bookId];
                return (
                  <section
                    key={bookGroup.bookId}
                    className="glossary-book-section"
                    aria-label={bookGroup.fullTitle}
                  >
                    <button
                      type="button"
                      className="glossary-book-header"
                      onClick={() => toggleBookCollapse(bookGroup.bookId)}
                      aria-expanded={!isCollapsed}
                    >
                      <div className="glossary-book-header-left">
                        <span className="glossary-book-title">{bookGroup.fullTitle}</span>
                        <span className="glossary-book-badge">
                          共 {bookGroup.total} 組 · {bookGroup.chapters.length} 節
                        </span>
                      </div>
                      <span className="glossary-book-chevron">
                        {isCollapsed ? '展開 ▾' : '收合 ▴'}
                      </span>
                    </button>

                    {!isCollapsed && (
                      <div className="glossary-chapter-groups">
                        {bookGroup.chapters.map((chap) => (
                          <div
                            key={`${bookGroup.bookId}-${chap.chapterId}-${chap.chapterTitle}`}
                            className="glossary-chapter-group"
                          >
                            <div className="glossary-chapter-head">
                              <span className="glossary-chapter-name">
                                {chap.chapterTitle === '典籍書名'
                                  ? '典籍總名'
                                  : bookGroup.bookId === 'thirtysix'
                                    ? `《三十六計》· ${chap.chapterTitle}`
                                    : `〈${chap.chapterTitle}〉`}
                                <span className="glossary-chapter-count">（{chap.items.length}）</span>
                              </span>
                              <a
                                href={
                                  bookGroup.bookId === 'thirtysix'
                                    ? '#/book/thirtysix'
                                    : `#/chapter/${chap.chapterId}`
                                }
                                className="glossary-chapter-link"
                                onClick={(e) =>
                                  handleLink(
                                    e,
                                    bookGroup.bookId === 'thirtysix'
                                      ? '#/book/thirtysix'
                                      : `#/chapter/${chap.chapterId}`
                                  )
                                }
                              >
                                {bookGroup.bookId === 'thirtysix' ? '赴速查卡 →' : '細讀此篇 →'}
                              </a>
                            </div>

                            {viewMode === 'compact' ? (
                              <div className="glossary-compact-list">
                                {chap.items.map((item) => {
                                  const tokenId = `dict-${item.key}`;
                                  const isSpeaking = speakingId === tokenId;
                                  const isExpanded = !!expandedKeys[item.key];
                                  return (
                                    <div
                                      key={item.key}
                                      className={`glossary-compact-row ${isExpanded ? 'expanded' : ''}`}
                                    >
                                      <div className="glossary-compact-main">
                                        <button
                                          type="button"
                                          className="glossary-compact-trigger"
                                          onClick={() => toggleExpandItem(item.key)}
                                          aria-expanded={isExpanded}
                                        >
                                          <span className="glossary-compact-word">
                                            {item.word}
                                            {item.isTricky && (
                                              <span className="tricky-dot" title="易讀錯正音">
                                                正音
                                              </span>
                                            )}
                                          </span>
                                          <span className="jyutping-badge">{item.jyutping}</span>
                                          <span className="homophone-note">近音「{item.homophone}」</span>
                                          <span className="glossary-expand-arrow">
                                            {isExpanded ? '收起 ▴' : '釋義 ▾'}
                                          </span>
                                        </button>

                                        <button
                                          type="button"
                                          id={`btn-dict-${item.audioId}`}
                                          className={`speak-pill ${isSpeaking ? 'speaking' : ''}`}
                                          onClick={() =>
                                            onSpeak({
                                              tokenId,
                                              audioId: item.audioId,
                                              word: item.word,
                                              jyutping: item.jyutping,
                                              homophone: item.homophone,
                                              ttsFallbackText: item.tts,
                                            })
                                          }
                                        >
                                          <SpeakerIcon size={13} />
                                          <span>聽粵音</span>
                                        </button>
                                      </div>

                                      {isExpanded && (
                                        <div className="glossary-compact-detail">
                                          <p className="glossary-item-meaning">{item.meaning}</p>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="glossary-grid">
                                {chap.items.map((item) => {
                                  const tokenId = `dict-${item.key}`;
                                  const isSpeaking = speakingId === tokenId;
                                  return (
                                    <article key={item.key} className="ornate-card glossary-item">
                                      <div>
                                        <div className="glossary-item-top">
                                          <h3 className="glossary-word">
                                            {item.word}
                                            {item.isTricky && (
                                              <span className="tricky-dot" style={{ marginLeft: '6px' }}>
                                                正音
                                              </span>
                                            )}
                                          </h3>
                                          <button
                                            type="button"
                                            id={`btn-dict-${item.audioId}`}
                                            className={`speak-pill ${isSpeaking ? 'speaking' : ''}`}
                                            onClick={() =>
                                              onSpeak({
                                                tokenId,
                                                audioId: item.audioId,
                                                word: item.word,
                                                jyutping: item.jyutping,
                                                homophone: item.homophone,
                                                ttsFallbackText: item.tts,
                                              })
                                            }
                                          >
                                            <SpeakerIcon size={13} />
                                            <span>聽粵音</span>
                                          </button>
                                        </div>

                                        <div className="glossary-phonetic-row">
                                          <span className="jyutping-badge">{item.jyutping}</span>
                                          <span className="homophone-note">近音「{item.homophone}」</span>
                                        </div>

                                        <p className="glossary-item-meaning">{item.meaning}</p>
                                      </div>
                                    </article>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* ================= TAB 2: 40s AUDIO BRIEFING DIRECTORY ================= */
        <>
          <div className="glossary-status-bar audio-dir-status-bar">
            <span className="glossary-status-text">
              共收錄 <strong>{totalFilteredAudio}</strong> 篇 40 秒香港粵語典雅導讀
              {bookFilter !== 'all' && ` · ${BOOK_LABEL_MAP[bookFilter] || ''}`}
              {activeTrackIndex >= 0 && ` · 第 ${activeTrackIndex + 1} / ${totalFilteredAudio} 篇`}
            </span>
          </div>

          {totalFilteredAudio > 0 && (
            <div className="ornate-card audio-dir-control-bar" id="audio-dir-control-bar">
              <div className="audio-dir-playback-row">
                <button
                  type="button"
                  id="btn-dir-autoplay-toggle"
                  className={`briefing-chip-btn audio-dir-autoplay-btn ${autoAdvance ? 'active' : ''}`}
                  onClick={() => setAutoAdvance((v) => !v)}
                  aria-pressed={autoAdvance}
                >
                  <span>{autoAdvance ? '✓ 自動連播下一篇' : '○ 播畢即停（單篇）'}</span>
                </button>

                <div className="audio-dir-skip-group">
                  {activeTrackIndex < 0 ? (
                    <button
                      type="button"
                      id="btn-dir-play-all"
                      className="briefing-chip-btn active"
                      onClick={handleStartPlaylistFromTop}
                    >
                      ▶ 從頭連播
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        id="btn-dir-prev"
                        className="briefing-chip-btn"
                        disabled={activeTrackIndex <= 0}
                        onClick={() => handleSkipRelative(-1)}
                        aria-label="上一篇"
                      >
                        ← 上一篇
                      </button>
                      <button
                        type="button"
                        id="btn-dir-next"
                        className="briefing-chip-btn"
                        disabled={activeTrackIndex >= totalFilteredAudio - 1}
                        onClick={() => handleSkipRelative(1)}
                        aria-label="下一篇"
                      >
                        下一篇 →
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="audio-speed-bar" role="group" aria-label="40秒典雅聽書播放速度">
                <span className="audio-speed-label">語速</span>
                <div className="audio-speed-pills">
                  {AUDIO_SPEED_OPTIONS.map((opt) => (
                    <button
                      key={opt.rate}
                      type="button"
                      id={`btn-dir-rate-${String(opt.rate).replace('.', '_')}`}
                      className={`audio-speed-pill ${playbackRate === opt.rate ? 'active' : ''}`}
                      onClick={() => handleSelectDirectoryRate(opt.rate)}
                      aria-pressed={playbackRate === opt.rate}
                      title={`${opt.label}（${opt.desc}）`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {groupedAudioChapters.length === 0 ? (
            <div
              className="ornate-card"
              style={{ padding: '40px', textAlign: 'center', color: 'var(--ink-muted)', marginTop: '16px' }}
            >
              找不到符合「{query}」的典雅聽書篇章。
            </div>
          ) : (
            <div className="glossary-book-sections">
              {groupedAudioChapters.map((group) => (
                <section key={group.bookId} className="glossary-book-section">
                  <div className="glossary-book-header glossary-book-header-static">
                    <div className="glossary-book-header-left">
                      <span className="glossary-book-title">{group.fullTitle}</span>
                      <span className="glossary-book-badge">共 {group.items.length} 篇</span>
                    </div>
                  </div>

                  <div className="audio-dir-list">
                    {group.items.map((ch) => {
                      const briefing = AUDIO_BRIEFINGS[ch.id];
                      const isThis = activeAudioId === ch.id;
                      const playingNow = isThis && isAudioPlaying;
                      const scriptOpen = openScriptId === ch.id;
                      const pct =
                        isThis && audioDuration > 0
                          ? Math.min(100, (audioTime / audioDuration) * 100)
                          : 0;

                      return (
                        <div
                          key={ch.id}
                          ref={(el) => {
                            cardRefs.current[ch.id] = el;
                          }}
                          data-audio-chapter={ch.id}
                          className={`ornate-card audio-dir-item ${isThis ? 'active' : ''}`}
                        >
                          <div className="audio-dir-main">
                            <button
                              type="button"
                              id={`btn-dir-play-${ch.id}`}
                              className={`briefing-play-btn audio-dir-play ${playingNow ? 'playing' : ''}`}
                              onClick={() => handleToggleDirectoryAudio(ch.id)}
                              aria-label={playingNow ? `暫停 ${ch.title}` : `播放 ${ch.title} 40秒典雅導讀`}
                            >
                              {playingNow ? (
                                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                                  <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
                                  <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
                                </svg>
                              ) : (
                                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                                  <path d="M8 5.14v14l11-7-11-7z" fill="currentColor" />
                                </svg>
                              )}
                            </button>

                            <div className="audio-dir-info">
                              <div className="audio-dir-title-row">
                                <h3 className="audio-dir-title">{ch.title}</h3>
                                <span className="audio-dir-vol">{ch.volume}</span>
                              </div>
                              <p className="audio-dir-tagline">{ch.tagline}</p>
                              {isThis && (
                                <div className="audio-dir-progress">
                                  <input
                                    type="range"
                                    min={0}
                                    max={audioDuration > 0 ? audioDuration : 40}
                                    step={0.1}
                                    value={audioTime}
                                    onChange={handleSeekDirectoryAudio}
                                    className="briefing-range audio-dir-range"
                                    style={{ '--progress': `${pct}%` }}
                                    aria-label={`${ch.title} 播放進度`}
                                  />
                                  <span className="audio-dir-timer">
                                    {formatSec(audioTime)} / {audioDuration > 0 ? formatSec(audioDuration) : '0:40'}
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="audio-dir-actions">
                              <button
                                type="button"
                                className={`briefing-chip-btn ${scriptOpen ? 'active' : ''}`}
                                onClick={() => setOpenScriptId(scriptOpen ? null : ch.id)}
                              >
                                {scriptOpen ? '收起文稿' : '導讀稿'}
                              </button>
                              <a
                                href={`#/chapter/${ch.id}`}
                                className="read-cta"
                                onClick={(e) => handleLink(e, `#/chapter/${ch.id}`)}
                              >
                                細讀 →
                              </a>
                            </div>
                          </div>

                          {scriptOpen && briefing && (
                            <div className="briefing-transcript">
                              <div className="briefing-transcript-label">香港粵語典雅導讀稿</div>
                              <p className="briefing-transcript-text">{briefing.script}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </>
      )}

      {activeAudioChapter && (
        <div
          id="audio-mini-player"
          className="audio-mini-player"
          role="region"
          aria-label="正在播放 40 秒粵語聽書"
        >
          <div className="audio-mini-progress-line" aria-hidden="true">
            <div
              className="audio-mini-progress-fill"
              style={{
                width: `${
                  audioDuration > 0
                    ? Math.min(100, (audioTime / audioDuration) * 100)
                    : 0
                }%`,
              }}
            />
          </div>
          <div className="audio-mini-inner">
            <button
              type="button"
              id="btn-mini-play"
              className={`briefing-play-btn audio-mini-play ${isAudioPlaying ? 'playing' : ''}`}
              onClick={() => handleToggleDirectoryAudio(activeAudioChapter.id)}
              aria-label={isAudioPlaying ? '暫停播放' : '繼續播放'}
            >
              {isAudioPlaying ? (
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
                  <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <path d="M8 5.14v14l11-7-11-7z" fill="currentColor" />
                </svg>
              )}
            </button>

            <div className="audio-mini-meta">
              <div className="audio-mini-title">{activeAudioChapter.title}</div>
              <div className="audio-mini-sub">
                {activeAudioChapter.book} · {formatSec(audioTime)} /{' '}
                {audioDuration > 0 ? formatSec(audioDuration) : '0:40'}
                {autoAdvance ? ' · 連播開' : ' · 單篇'}
              </div>
            </div>

            <div className="audio-mini-controls">
              <button
                type="button"
                id="btn-mini-prev"
                className="audio-mini-btn"
                onClick={() => handleSkipRelative(-1)}
                aria-label="上一篇"
                title="上一篇"
              >
                ⏮
              </button>
              <button
                type="button"
                id="btn-mini-next"
                className="audio-mini-btn"
                onClick={() => handleSkipRelative(1)}
                aria-label="下一篇"
                title="下一篇"
              >
                ⏭
              </button>
              <button
                type="button"
                id="btn-mini-rate"
                className="audio-mini-rate-btn"
                onClick={handleCycleMiniRate}
                aria-label="切換播放速度"
                title="點按切換 6 段播放速度"
              >
                {playbackRate === 1 ? '1.0×' : `${playbackRate}×`}
              </button>
              <button
                type="button"
                id="btn-mini-close"
                className="audio-mini-btn"
                onClick={handleCloseMiniPlayer}
                aria-label="關閉播放器"
                title="停止並收起"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
