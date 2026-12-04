import { useState, useRef, useEffect, useCallback } from 'react';
import { ALL_PILLS, CHAPTERS, DAILY_SLIPS } from './data/chapters';
import { playCantoneseAudio, stopCantoneseAudio } from './utils/cantoneseAudio';
import { loadReadingState, saveReadingState } from './utils/readingStorage';
import { Navbar } from './components/Navbar';
import { HeroScroll } from './components/HeroScroll';
import { ChapterCard } from './components/ChapterCard';
import { HeritageGallery } from './components/HeritageGallery';
import { ArticleView } from './components/ArticleView';
import { StrategyQuiz } from './components/StrategyQuiz';
import { GlossaryView } from './components/GlossaryView';
import { ThirtySixView } from './components/ThirtySixView';
import { PrescriptionView } from './components/PrescriptionView';
import { AudioToast } from './components/AudioToast';

function parseHashRoute(hashStr) {
  const clean = (hashStr || '').replace(/^#\/?/, '').trim();
  if (!clean) {
    return { page: 'home', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
  }
  if (clean === 'rx') {
    return { page: 'rx', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
  }
  if (clean === '36') {
    return { page: 'thirtysix', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
  }
  if (clean === 'quiz') {
    return { page: 'quiz', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
  }
  if (clean === 'glossary') {
    return { page: 'glossary', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
  }
  if (clean === 'heritage') {
    return { page: 'home', bookFilter: 'all', pillFilter: '全部錦囊', section: 'heritage', chapterId: null };
  }
  if (clean.startsWith('book/')) {
    const book = clean.slice(5);
    const valid =
      book === 'guiguzi' ||
      book === 'liutao' ||
      book === 'sunzi' ||
      book === 'zhanguoce' ||
      book === 'saved'
        ? book
        : 'all';
    return { page: 'home', bookFilter: valid, pillFilter: '全部錦囊', section: 'catalog', chapterId: null };
  }
  if (clean.startsWith('pill/')) {
    const decoded = decodeURIComponent(clean.slice(5));
    const validPill = ALL_PILLS.includes(decoded) ? decoded : '全部錦囊';
    return { page: 'home', bookFilter: 'all', pillFilter: validPill, section: 'catalog', chapterId: null };
  }
  if (clean.startsWith('chapter/')) {
    const id = clean.slice(8);
    const found = CHAPTERS.find((c) => c.id === id);
    if (found) {
      return { page: 'article', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: found.id };
    }
  }
  return { page: 'home', bookFilter: 'all', pillFilter: '全部錦囊', section: null, chapterId: null };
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
  const [activeSection, setActiveSection] = useState(initialRoute.section);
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
  const [slipIndex, setSlipIndex] = useState(0);
  const [speakingId, setSpeakingId] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);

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

  const scrollToTarget = useCallback((section) => {
    if (section === 'heritage') {
      setTimeout(() => {
        document
          .getElementById('heritage-gallery')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (section === 'catalog') {
      setTimeout(() => {
        document
          .getElementById('catalog-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const applyRoute = useCallback(
    (route, shouldScroll = true) => {
      stopCantoneseAudio();
      setSpeakingId(null);
      setPage(route.page);
      setActiveSection(route.section);

      if (route.page === 'article' && route.chapterId) {
        setActiveChapterId(route.chapterId);
        markChapterRead(route.chapterId);
        if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (
        route.page === 'rx' ||
        route.page === 'quiz' ||
        route.page === 'glossary' ||
        route.page === 'thirtysix'
      ) {
        if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setBookFilter(route.bookFilter);
        setPillFilter(route.pillFilter);
        setSearchQuery('');
        if (shouldScroll) scrollToTarget(route.section);
      }
    },
    [scrollToTarget, markChapterRead]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      applyRoute(next, true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRoute]);

  useEffect(() => {
    if (initialRoute.section) {
      scrollToTarget(initialRoute.section);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (page === 'article') {
      const ch = CHAPTERS.find((c) => c.id === activeChapterId);
      document.title = ch
        ? `${ch.title} · ${ch.book} — 華夏策略學`
        : '華夏策略學 — 古典謀略與當代人生實踐';
    } else if (page === 'rx') {
      document.title = '痛點處方籤 — 華夏策略學';
    } else if (page === 'thirtysix') {
      document.title = '《三十六計》精選速查卡 — 華夏策略學';
    } else if (page === 'quiz') {
      document.title = '華夏策略人格自測 — 華夏策略學';
    } else if (page === 'glossary') {
      document.title = '古籍難字・香港粵語發音詞典 — 華夏策略學';
    } else {
      document.title = '華夏策略學 — 古典謀略與當代人生實踐';
    }
  }, [page, activeChapterId]);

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

  const q = searchQuery.trim().toLowerCase();
  const filteredChapters = CHAPTERS.filter((ch) => {
    const matchBook =
      bookFilter === 'all'
        ? true
        : bookFilter === 'saved'
          ? readingState.bookmarks.includes(ch.id)
          : ch.bookId === bookFilter;
    const matchPill =
      pillFilter === '全部錦囊' || ch.pills.includes(pillFilter);
    if (!matchBook || !matchPill) return false;
    if (!q) return true;
    const haystack = [
      ch.book,
      ch.title,
      ch.tagline,
      ch.hook,
      ch.translation,
      ...ch.pills,
      ch.scenarios.career.headline,
      ch.scenarios.career.body,
      ch.scenarios.career.dialogue?.better || '',
      ch.scenarios.love.headline,
      ch.scenarios.love.body,
      ch.scenarios.love.dialogue?.better || '',
      ch.scenarios.friendship.headline,
      ch.scenarios.friendship.body,
      ch.scenarios.friendship.dialogue?.better || '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const guiguziCount = CHAPTERS.filter((c) => c.bookId === 'guiguzi').length;
  const liutaoCount = CHAPTERS.filter((c) => c.bookId === 'liutao').length;
  const sunziCount = CHAPTERS.filter((c) => c.bookId === 'sunzi').length;
  const zhanguoceCount = CHAPTERS.filter((c) => c.bookId === 'zhanguoce').length;
  const savedCount = readingState.bookmarks.filter((id) =>
    CHAPTERS.some((c) => c.id === id)
  ).length;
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
        activeSection={activeSection}
        fontSize={fontSize}
        onDecreaseFont={handleDecreaseFont}
        onResetFont={handleResetFont}
        onIncreaseFont={handleIncreaseFont}
        onNavigate={navigate}
      />

      <main className="container">
        {page === 'home' ? (
          <div className="fade-up">
            <HeroScroll
              speakingId={speakingId}
              onSpeak={handleSpeak}
              onNavigate={navigate}
            />

            {/* Signature Interactive Features Strip (4 Cards: 4-col desktop, 2x2 Fold/tablet, 1-col mobile) */}
            <section className="feature-strip" aria-label="特色互動專區">
              <a
                href="#/rx"
                id="home-card-rx"
                className="ornate-card ornate-corners feature-entry-card"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate('#/rx');
                }}
              >
                <div>
                  <div className="feature-entry-head">
                    <span className="seal-solid feature-seal">處方</span>
                    <span className="feature-kicker">12 帖解憂 · 一鍵配策</span>
                  </div>
                  <h2 className="feature-title">痛點處方籤</h2>
                  <p className="feature-desc">
                    臨時加單、轉工內耗、曖昧拉扯、朋友情勒——點選困擾即開「主輔雙策＋即用金句」。
                  </p>
                </div>
                <span className="read-cta">立即開方 →</span>
              </a>

              <a
                href="#/36"
                id="home-card-36"
                className="ornate-card ornate-corners feature-entry-card"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate('#/36');
                }}
              >
                <div>
                  <div className="feature-entry-head">
                    <span className="seal-outline feature-seal">錦囊</span>
                    <span className="feature-kicker">精選 12 計 · 一分鐘速查</span>
                  </div>
                  <h2 className="feature-title">《三十六計》速查卡</h2>
                  <p className="feature-desc">
                    以逸待勞、暗度陳倉、欲擒故縱、金蟬脫殼——含粵語讀音、現代正用與反制自保法。
                  </p>
                </div>
                <span className="read-cta">打開錦囊 →</span>
              </a>

              <a
                href="#/quiz"
                id="home-card-quiz"
                className="ornate-card ornate-corners feature-entry-card"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate('#/quiz');
                }}
              >
                <div>
                  <div className="feature-entry-head">
                    <span className="seal-outline feature-seal">自測</span>
                    <span className="feature-kicker">6 題情境 · 2 分鐘</span>
                  </div>
                  <h2 className="feature-title">華夏策略人格自測</h2>
                  <p className="feature-desc">
                    測出你屬於「渭水垂釣」、「鬼谷捭闔」、「孫子廟算」定係「青綠柔化」型與必讀書單。
                  </p>
                </div>
                <span className="read-cta">開始測驗 →</span>
              </a>

              <a
                href="#/glossary"
                id="home-card-glossary"
                className="ornate-card ornate-corners feature-entry-card"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate('#/glossary');
                }}
              >
                <div>
                  <div className="feature-entry-head">
                    <span className="seal-solid feature-seal">粵音</span>
                    <span className="feature-kicker">73 組生僻字正音庫</span>
                  </div>
                  <h2 className="feature-title">古籍難字粵語詞典</h2>
                  <p className="feature-desc">
                    一次收錄捭闔、抵巇、豹韜、馮諼、說難、昳麗、逆鱗等粵拼、近音與廣東話讀音。
                  </p>
                </div>
                <span className="read-cta">翻閱詞典 →</span>
              </a>
            </section>

            {/* Situation Filter (煩惱錦囊) + Keyword Search + Daily Slip */}
            <section className="control-grid" aria-label="煩惱錦囊與今日一策">
              <div className="ornate-card filter-panel">
                <div>
                  <div className="panel-heading-row">
                    <h2 className="panel-title">
                      <span className="panel-dot" />
                      煩惱錦囊 · 按當下情境尋策
                    </h2>
                    <span
                      style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}
                    >
                      共 {filteredChapters.length} 篇對應策論
                    </span>
                  </div>

                  <div className="search-row">
                    <input
                      type="text"
                      id="strategy-search"
                      className="search-input"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜尋關鍵詞：如「轉工」「逆鱗」「破冰」「曖昧」「上司」「三窟」…"
                      aria-label="搜尋策略篇章"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className="search-clear"
                        onClick={() => setSearchQuery('')}
                        aria-label="清除搜尋"
                      >
                        ×
                      </button>
                    )}
                  </div>

                  <div className="pill-wrap">
                    {ALL_PILLS.map((pill) => (
                      <button
                        key={pill}
                        type="button"
                        className={`pill-btn ${pillFilter === pill ? 'active' : ''}`}
                        onClick={() => {
                          setPillFilter(pill);
                          setActiveSection(null);
                        }}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="book-tabs">
                  <span style={{ color: 'var(--ink-muted)' }}>典籍分類：</span>
                  {[
                    { id: 'all', label: `全部典籍（${CHAPTERS.length}）` },
                    { id: 'guiguzi', label: `鬼谷子（${guiguziCount}）` },
                    { id: 'liutao', label: `姜太公六韜（${liutaoCount}）` },
                    { id: 'sunzi', label: `孫子兵法（${sunziCount}）` },
                    { id: 'zhanguoce', label: `戰國策・韓非子（${zhanguoceCount}）` },
                    { id: 'saved', label: `★ 已收藏（${savedCount}）` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      id={`book-tab-${tab.id}`}
                      className={`book-tab-btn ${bookFilter === tab.id ? 'active' : ''}`}
                      onClick={() => {
                        setBookFilter(tab.id);
                        setActiveSection(null);
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <aside className="slip-card ornate-corners">
                <div>
                  <div className="slip-header">
                    <span>
                      今日一策 · 抽箋（{slipIndex + 1}/{DAILY_SLIPS.length}）
                    </span>
                    <button
                      type="button"
                      id="btn-redraw-slip"
                      className="slip-redraw"
                      onClick={() =>
                        setSlipIndex((idx) => (idx + 1) % DAILY_SLIPS.length)
                      }
                    >
                      換一箋 ↻
                    </button>
                  </div>
                  <div className="slip-book" style={{ marginTop: '12px' }}>
                    {activeSlip.book}
                  </div>
                  <p className="slip-quote">「{activeSlip.quote}」</p>
                  <p className="slip-note">{activeSlip.note}</p>
                </div>

                <a
                  href={`#/chapter/${activeSlip.id}`}
                  className="slip-link"
                  onClick={(e) => {
                    if (
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button !== 0
                    ) {
                      return;
                    }
                    e.preventDefault();
                    navigate(`#/chapter/${activeSlip.id}`);
                  }}
                >
                  閱讀此篇完整解讀 →
                </a>
              </aside>
            </section>

            <div className="gold-divider">
              <span className="gold-divider-diamond" />
            </div>

            {/* Chapter Catalog Grid */}
            <section
              id="catalog-section"
              className="scroll-anchor"
              aria-labelledby="catalog-heading"
            >
              <div className="section-head">
                <div>
                  <div className="section-kicker">
                    FOUR PILLARS ·{' '}
                    {bookFilter === 'guiguzi'
                      ? '鬼谷子專卷精選'
                      : bookFilter === 'liutao'
                        ? '姜太公六韜專卷精選'
                        : bookFilter === 'sunzi'
                          ? '孫子兵法專卷精選'
                          : bookFilter === 'zhanguoce'
                            ? '戰國策・韓非子歷史說服專欄'
                            : bookFilter === 'saved'
                              ? '個人書籤收藏夾'
                              : `鬼谷子・六韜・孫子・戰國策韓非子（${CHAPTERS.length} 篇）`}
                  </div>
                  <h2 id="catalog-heading" className="section-title">
                    {bookFilter === 'guiguzi'
                      ? '《鬼谷子》精讀書目'
                      : bookFilter === 'liutao'
                        ? '《六韜》精讀書目'
                        : bookFilter === 'sunzi'
                          ? '《孫子兵法》精讀書目'
                          : bookFilter === 'zhanguoce'
                            ? '《戰國策・韓非子》歷史說服專欄'
                            : bookFilter === 'saved'
                              ? '★ 我的收藏策論'
                              : '精讀策論書目'}
                  </h2>
                </div>

                <div className="progress-pill" id="reading-progress-pill">
                  <span>已讀進度</span>
                  <strong>
                    {readCount} / {CHAPTERS.length} 篇
                  </strong>
                </div>
              </div>

              {filteredChapters.length === 0 ? (
                <div
                  className="ornate-card"
                  style={{
                    padding: '44px',
                    textAlign: 'center',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <p style={{ margin: '0 0 16px' }}>
                    {bookFilter === 'saved'
                      ? '你尚未收藏任何策論，點選卡片右上角「☆」即可加入書籤。'
                      : `找不到符合「${searchQuery || pillFilter}」的策論。`}
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setBookFilter('all');
                      setPillFilter('全部錦囊');
                      setSearchQuery('');
                    }}
                  >
                    重設篩選並顯示全部 {CHAPTERS.length} 篇
                  </button>
                </div>
              ) : (
                <div className="chapter-grid">
                  {filteredChapters.map((chapter) => (
                    <ChapterCard
                      key={chapter.id}
                      chapter={chapter}
                      speakingId={speakingId}
                      isBookmarked={readingState.bookmarks.includes(chapter.id)}
                      isRead={readingState.readIds.includes(chapter.id)}
                      onToggleBookmark={handleToggleBookmark}
                      onSpeak={handleSpeak}
                      onNavigate={navigate}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Museum & Heritage Gallery */}
            <HeritageGallery onNavigate={navigate} />
          </div>
        ) : page === 'rx' ? (
          <PrescriptionView onNavigate={navigate} />
        ) : page === 'thirtysix' ? (
          <ThirtySixView
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onNavigate={navigate}
          />
        ) : page === 'quiz' ? (
          <StrategyQuiz onNavigate={navigate} />
        ) : page === 'glossary' ? (
          <GlossaryView
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onNavigate={navigate}
          />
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
            畫作與古蹟影像來源：唐閻立本《步輦圖》、五代董源《瀟湘圖》、北宋王希孟《千里江山圖》與趙佶《聽琴圖》（北京故宮博物院藏，公共領域）、五代巨然《秋山問道圖》、北宋郭熙《早春圖》、范寬《溪山行旅圖》、趙佶《文會圖》、南宋馬遠《山徑春行圖》、馬麟《靜聽松風圖》、夏圭《溪山清遠圖》、李唐《萬壑松風圖》與元代倪瓚《容膝齋圖》（台北故宮博物院藏，公共領域）、南宋馬遠《高士觀梅圖》與元代吳鎮《漁父圖》（公共領域）、南宋陳容《九龍圖》（波士頓美術館藏，公共領域）、元代黃公望《富春山居圖》（公共領域）、《清明上河圖》（CC0）、戰國清華竹簡與《孫子兵法》竹簡（公共領域／CC0）、蘇州拙政園（CC BY-SA 4.0）、長沙岳麓書院（CC BY 2.0）、北京故宮角樓（CC BY-SA 3.0），以及本站訂製水墨策論插畫。
          </div>
        </div>
      </footer>

      <AudioToast toast={toast} />
    </div>
  );
}
