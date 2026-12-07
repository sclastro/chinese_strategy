import { useState, useRef, useEffect, useCallback } from 'react';
import { ALL_PILLS, CHAPTERS, DAILY_SLIPS } from './data/chapters';
import { playCantoneseAudio, stopCantoneseAudio } from './utils/cantoneseAudio';
import { loadReadingState, saveReadingState } from './utils/readingStorage';
import { Navbar } from './components/Navbar';
import { HomeLobby } from './components/HomeLobby';
import { LibraryView } from './components/LibraryView';
import { HeritageGallery } from './components/HeritageGallery';
import { ArticleView } from './components/ArticleView';
import { StrategyQuiz } from './components/StrategyQuiz';
import { GlossaryView, GLOSSARY_COUNT } from './components/GlossaryView';
import { PrescriptionView } from './components/PrescriptionView';
import { AudioToast } from './components/AudioToast';

const VALID_BOOK_FILTERS = new Set([
  'all',
  'guiguzi',
  'liutao',
  'sunzi',
  'zhanguoce',
  'xiuxin',
  'yijing',
  'shijian',
  'thirtysix',
  'saved',
]);

function getDailySlipIndex(total) {
  if (!total) return 0;
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 2147483647;
  }
  return Math.abs(hash) % total;
}

function parseHashRoute(hashStr) {
  const clean = (hashStr || '').replace(/^#\/?/, '').trim();
  const base = {
    page: 'home',
    bookFilter: 'all',
    pillFilter: '全部錦囊',
    chapterId: null,
    glossaryTab: 'lexicon',
  };
  if (!clean) return base;
  if (clean === 'library') {
    return { ...base, page: 'library' };
  }
  // Backward-compatible alias: #/36 opens Thirty-Six Stratagems inside unified Library
  if (clean === '36') {
    return { ...base, page: 'library', bookFilter: 'thirtysix' };
  }
  if (clean === 'rx' || clean === 'toolkit') {
    return { ...base, page: 'rx' };
  }
  if (clean === 'quiz') {
    return { ...base, page: 'quiz' };
  }
  if (clean === 'glossary') {
    return { ...base, page: 'glossary', glossaryTab: 'lexicon' };
  }
  if (clean === 'glossary/audio' || clean === 'audio') {
    return { ...base, page: 'glossary', glossaryTab: 'audio' };
  }
  if (clean === 'heritage') {
    return { ...base, page: 'heritage' };
  }
  if (clean.startsWith('book/')) {
    const book = clean.slice(5);
    const valid = VALID_BOOK_FILTERS.has(book) ? book : 'all';
    return { ...base, page: 'library', bookFilter: valid };
  }
  if (clean.startsWith('pill/')) {
    let decoded = '';
    try {
      decoded = decodeURIComponent(clean.slice(5));
    } catch {
      decoded = '';
    }
    const validPill = ALL_PILLS.includes(decoded) ? decoded : '全部錦囊';
    return { ...base, page: 'library', pillFilter: validPill };
  }
  if (clean.startsWith('chapter/')) {
    const id = clean.slice(8);
    const found = CHAPTERS.find((c) => c.id === id);
    if (found) {
      return { ...base, page: 'article', chapterId: found.id };
    }
  }
  return base;
}

const FONT_SIZES = ['sm', 'md', 'lg', 'xl'];

function getInitialFontSize() {
  if (typeof window === 'undefined') return 'md';
  try {
    const saved = window.localStorage.getItem('chinese-strategy-font-size');
    return FONT_SIZES.includes(saved) ? saved : 'md';
  } catch {
    return 'md';
  }
}

export default function App() {
  const initialRoute = parseHashRoute(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [page, setPage] = useState(initialRoute.page);
  const [bookFilter, setBookFilter] = useState(initialRoute.bookFilter);
  const [pillFilter, setPillFilter] = useState(initialRoute.pillFilter);
  const [glossaryTab, setGlossaryTab] = useState(initialRoute.glossaryTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState(
    initialRoute.chapterId || 'baihe'
  );
  const [fontSize, setFontSize] = useState(getInitialFontSize);
  const [readingState, setReadingState] = useState(() => {
    const base = loadReadingState();
    if (
      initialRoute.page === 'article' &&
      initialRoute.chapterId &&
      !base.readIds.includes(initialRoute.chapterId)
    ) {
      const next = { ...base, readIds: [...base.readIds, initialRoute.chapterId] };
      saveReadingState(next);
      return next;
    }
    return base;
  });
  const [slipIndex, setSlipIndex] = useState(() =>
    getDailySlipIndex(DAILY_SLIPS.length)
  );
  const [speakingId, setSpeakingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const toastTimeoutRef = useRef(null);
  const skipHashApplyRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
    try {
      window.localStorage.setItem('chinese-strategy-font-size', fontSize);
    } catch {
      // Ignore storage restrictions
    }
  }, [fontSize]);

  const updateReadingState = useCallback((updater) => {
    setReadingState((prev) => {
      const next = updater(prev);
      saveReadingState(next);
      return next;
    });
  }, []);

  const markChapterRead = useCallback(
    (chapterId) => {
      updateReadingState((prev) =>
        prev.readIds.includes(chapterId)
          ? prev
          : { ...prev, readIds: [...prev.readIds, chapterId] }
      );
    },
    [updateReadingState]
  );

  const handleToggleBookmark = useCallback(
    (chapterId) => {
      updateReadingState((prev) => {
        const exists = prev.bookmarks.includes(chapterId);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((id) => id !== chapterId)
            : [...prev.bookmarks, chapterId],
        };
      });
    },
    [updateReadingState]
  );

  const handleToggleRead = useCallback(
    (chapterId) => {
      updateReadingState((prev) => {
        const exists = prev.readIds.includes(chapterId);
        return {
          ...prev,
          readIds: exists
            ? prev.readIds.filter((id) => id !== chapterId)
            : [...prev.readIds, chapterId],
        };
      });
    },
    [updateReadingState]
  );

  const handleSaveNote = useCallback(
    (chapterId, text) => {
      updateReadingState((prev) => ({
        ...prev,
        notes: { ...prev.notes, [chapterId]: text },
      }));
    },
    [updateReadingState]
  );

  const handleDecreaseFont = () => {
    setFontSize((curr) => {
      const idx = FONT_SIZES.indexOf(curr);
      return idx > 0 ? FONT_SIZES[idx - 1] : curr;
    });
  };

  const handleIncreaseFont = () => {
    setFontSize((curr) => {
      const idx = FONT_SIZES.indexOf(curr);
      return idx < FONT_SIZES.length - 1 ? FONT_SIZES[idx + 1] : curr;
    });
  };

  const handleResetFont = () => setFontSize('md');

  const applyRoute = useCallback(
    (route, shouldScroll = true) => {
      stopCantoneseAudio();
      setSpeakingId(null);
      setPage(route.page);

      if (route.page === 'article' && route.chapterId) {
        setActiveChapterId(route.chapterId);
        markChapterRead(route.chapterId);
      } else if (route.page === 'library') {
        setBookFilter(route.bookFilter);
        setPillFilter(route.pillFilter);
        setSearchQuery('');
      } else if (route.page === 'glossary') {
        setGlossaryTab(route.glossaryTab || 'lexicon');
      }

      if (shouldScroll) {
        window.scrollTo(0, 0);
      }
    },
    [markChapterRead]
  );

  useEffect(() => {
    const onHashChange = () => {
      if (skipHashApplyRef.current) {
        skipHashApplyRef.current = false;
        return;
      }
      const next = parseHashRoute(window.location.hash);
      applyRoute(next, true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRoute]);

  useEffect(() => {
    if (page === 'article') {
      const ch = CHAPTERS.find((c) => c.id === activeChapterId);
      document.title = ch
        ? `${ch.title} · ${ch.book} — 華夏策略學`
        : '華夏策略學 — 古典謀略與當代人生實踐';
    } else if (page === 'library') {
      document.title =
        bookFilter === 'thirtysix'
          ? '《三十六計》速查卡 · 典籍書閣 — 華夏策略學'
          : '典籍書閣 — 華夏策略學';
    } else if (page === 'rx') {
      document.title = '痛點處方籤 · 實戰解憂 — 華夏策略學';
    } else if (page === 'quiz') {
      document.title = '華夏策略人格自測 · 實戰解憂 — 華夏策略學';
    } else if (page === 'glossary') {
      document.title =
        glossaryTab === 'audio'
          ? '40 秒香港粵語典雅聽書目錄 — 華夏策略學'
          : '古籍難字・香港粵語發音詞典 — 華夏策略學';
    } else if (page === 'heritage') {
      document.title = '古蹟與傳世畫卷 — 華夏策略學';
    } else {
      document.title = '華夏策略學 — 古典謀略與當代人生實踐';
    }
  }, [page, activeChapterId, bookFilter, glossaryTab]);

  const navigate = useCallback(
    (hashRoute) => {
      const normalized = hashRoute.startsWith('#') ? hashRoute : `#${hashRoute}`;
      const parsed = parseHashRoute(normalized);
      if (window.location.hash !== normalized) {
        window.location.hash = normalized;
      } else {
        applyRoute(parsed, true);
      }
    },
    [applyRoute]
  );

  // Sync URL hash without wiping in-page search/pill state or yanking scroll
  const syncHashSilently = useCallback((targetHash) => {
    if (window.location.hash !== targetHash) {
      skipHashApplyRef.current = true;
      window.location.hash = targetHash;
    }
  }, []);

  const handleSelectBookInLibrary = useCallback(
    (nextBook) => {
      setBookFilter(nextBook);
      const target = nextBook === 'all' ? '#/library' : `#/book/${nextBook}`;
      syncHashSilently(target);
    },
    [syncHashSilently]
  );

  const handleResetLibraryFilters = useCallback(() => {
    setBookFilter('all');
    setPillFilter('全部錦囊');
    setSearchQuery('');
    syncHashSilently('#/library');
  }, [syncHashSilently]);

  const handleGlossaryTabChange = useCallback(
    (nextTab) => {
      setGlossaryTab(nextTab);
      const target = nextTab === 'audio' ? '#/glossary/audio' : '#/glossary';
      syncHashSilently(target);
    },
    [syncHashSilently]
  );

  const showToast = (label, detail) => {
    setToast({ label, detail });
    clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  };

  const handleSpeak = ({
    tokenId,
    audioId,
    word,
    jyutping,
    homophone,
    ttsFallbackText,
  }) => {
    if (speakingId === tokenId) {
      stopCantoneseAudio();
      setSpeakingId(null);
      return;
    }

    const detail = jyutping
      ? `${word} · ${jyutping}${homophone ? `（近音：${homophone}）` : ''}`
      : word;

    setSpeakingId(tokenId);
    playCantoneseAudio({
      audioId,
      ttsFallbackText: ttsFallbackText || word,
      onStart: (mode) => {
        showToast(
          mode === 'studio' ? '香港粵語發音播放中' : '粵語語音播放中',
          detail
        );
      },
      onEnd: () => {
        setSpeakingId((curr) => (curr === tokenId ? null : curr));
      },
    });
  };

  const readCount = readingState.readIds.filter((id) =>
    CHAPTERS.some((c) => c.id === id)
  ).length;
  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];
  const activeSlip = DAILY_SLIPS[slipIndex];

  return (
    <div>
      <Navbar
        page={page}
        fontSize={fontSize}
        onDecreaseFont={handleDecreaseFont}
        onResetFont={handleResetFont}
        onIncreaseFont={handleIncreaseFont}
        onNavigate={navigate}
      />

      <main className="container">
        {page === 'home' ? (
          <HomeLobby
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onNavigate={navigate}
            activeSlip={activeSlip}
            slipIndex={slipIndex}
            totalSlips={DAILY_SLIPS.length}
            onNextSlip={() => setSlipIndex((idx) => (idx + 1) % DAILY_SLIPS.length)}
            readCount={readCount}
            totalChapters={CHAPTERS.length}
            glossaryCount={GLOSSARY_COUNT}
          />
        ) : page === 'library' ? (
          <LibraryView
            bookFilter={bookFilter}
            pillFilter={pillFilter}
            searchQuery={searchQuery}
            readingState={readingState}
            speakingId={speakingId}
            onSelectBook={handleSelectBookInLibrary}
            onSelectPill={setPillFilter}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetLibraryFilters}
            onToggleBookmark={handleToggleBookmark}
            onSpeak={handleSpeak}
            onNavigate={navigate}
          />
        ) : page === 'rx' ? (
          <PrescriptionView onNavigate={navigate} />
        ) : page === 'quiz' ? (
          <StrategyQuiz onNavigate={navigate} />
        ) : page === 'glossary' ? (
          <GlossaryView
            initialTab={glossaryTab}
            onTabChange={handleGlossaryTabChange}
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onNavigate={navigate}
          />
        ) : page === 'heritage' ? (
          <HeritageGallery onNavigate={navigate} />
        ) : (
          <ArticleView
            key={activeChapter.id}
            chapter={activeChapter}
            speakingId={speakingId}
            isBookmarked={readingState.bookmarks.includes(activeChapter.id)}
            isRead={readingState.readIds.includes(activeChapter.id)}
            note={readingState.notes[activeChapter.id] || ''}
            onToggleBookmark={handleToggleBookmark}
            onToggleRead={handleToggleRead}
            onSaveNote={handleSaveNote}
            onSpeak={handleSpeak}
            onNavigate={navigate}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              className="seal-outline"
              style={{ padding: '3px 7px', fontSize: '0.74rem' }}
            >
              正道
            </span>
            <span>古為今用，重在洞悉局勢與自我修持，而非操控人心。</span>
          </div>
          <div className="font-serif" style={{ letterSpacing: '0.16em' }}>
            華夏策略學 · 宋韻青綠典藏版
          </div>
          <div className="footer-credits">
            畫作與古蹟影像來源：唐閻立本《步輦圖》、五代董源《瀟湘圖》、北宋王希孟《千里江山圖》、趙佶《聽琴圖》、南宋馬遠《水圖》與《踏歌圖》（北京故宮博物院藏，公共領域）、五代南唐趙幹《江行初雪圖》、巨然《秋山問道圖》、北宋郭熙《早春圖》、范寬《溪山行旅圖》、趙佶《文會圖》、南宋馬遠《山徑春行圖》、馬麟《靜聽松風圖》與《秉燭夜遊圖》、夏圭《溪山清遠圖》、李唐《萬壑松風圖》、劉松年《羅漢圖》、蘇漢臣《秋庭戲嬰圖》、元代趙孟頫《鵲華秋色圖》、倪瓚《容膝齋圖》、明代沈周《廬山高圖》與仇英《漢宮春曉圖》（台北故宮博物院藏，公共領域）、唐韓幹《照夜白圖》、北宋傳屈鼎《夏山圖》、郭熙《樹色平遠圖》、南宋馬遠《高士觀瀑圖》與《月下賞梅圖》、元代趙孟頫《人馬圖》、柯九思《臨文同墨竹圖》、倪瓚《虞山林壑圖》、王蒙《素庵圖》、明代佚名《雲龍圖》、唐寅《觀瀑圖》與《垂虹別意圖》、仇英《蘇惠織錦回文圖》、文徵明《叢桂齋圖》與沈周、文徵明《合璧山水圖》（紐約大都會藝術博物館藏，CC0）、南宋米友仁《雲山圖》（克利夫蘭藝術博物館藏，CC0）、南宋馬遠《寒江獨釣圖》（東京國立博物館藏，公共領域）、北宋許道寧《雪溪漁艇圖》、南宋馬遠《高士觀梅圖》與元代吳鎮《漁父圖》（公共領域）、南宋陳容《九龍圖》（波士頓美術館藏，公共領域）、元代黃公望《富春山居圖》（公共領域）、《清明上河圖》（CC0）、戰國清華竹簡與《孫子兵法》竹簡（公共領域／CC0）、蘇州拙政園（CC BY-SA 4.0）、長沙岳麓書院（CC BY 2.0）、北京故宮角樓（CC BY-SA 3.0），以及本站訂製水墨策論插畫。
          </div>
        </div>
      </footer>

      {showBackTop && (
        <button
          type="button"
          id="btn-back-to-top"
          className="back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="返回頁面頂部"
          title="返回頂部"
        >
          ↑
        </button>
      )}

      <AudioToast toast={toast} />
    </div>
  );
}
