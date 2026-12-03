import { useState, useRef } from 'react';
import { ALL_PILLS, CHAPTERS, DAILY_SLIPS } from './data/chapters';
import { playCantoneseAudio, stopCantoneseAudio } from './utils/cantoneseAudio';
import { Navbar } from './components/Navbar';
import { HeroScroll } from './components/HeroScroll';
import { ChapterCard } from './components/ChapterCard';
import { HeritageGallery } from './components/HeritageGallery';
import { ArticleView } from './components/ArticleView';
import { AudioToast } from './components/AudioToast';

export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'article'
  const [bookFilter, setBookFilter] = useState('all'); // 'all' | 'guiguzi' | 'liutao'
  const [pillFilter, setPillFilter] = useState('全部錦囊');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState('baihe');
  const [slipIndex, setSlipIndex] = useState(0);
  const [speakingId, setSpeakingId] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);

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

  const handleGoHome = (nextBookFilter) => {
    setPage('home');
    if (nextBookFilter) setBookFilter(nextBookFilter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    setPage('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToHeritage = () => {
    if (page !== 'home') {
      setPage('home');
      setTimeout(() => {
        document
          .getElementById('heritage-gallery')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document
        .getElementById('heritage-gallery')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredChapters = CHAPTERS.filter((ch) => {
    const matchBook = bookFilter === 'all' || ch.bookId === bookFilter;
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
      ch.scenarios.love.headline,
      ch.scenarios.love.body,
      ch.scenarios.friendship.headline,
      ch.scenarios.friendship.body,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const guiguziCount = CHAPTERS.filter((c) => c.bookId === 'guiguzi').length;
  const liutaoCount = CHAPTERS.filter((c) => c.bookId === 'liutao').length;

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];
  const activeSlip = DAILY_SLIPS[slipIndex];

  return (
    <div>
      <Navbar
        page={page}
        bookFilter={bookFilter}
        onGoHome={handleGoHome}
        onScrollToHeritage={handleScrollToHeritage}
      />

      <main className="container">
        {page === 'home' ? (
          <div className="fade-up">
            <HeroScroll
              speakingId={speakingId}
              onSpeak={handleSpeak}
              onOpenChapter={handleOpenChapter}
            />

            {/* Situation Filter (煩惱錦囊) + Keyword Search + Daily Slip */}
            <section className="control-grid" aria-label="煩惱錦囊與今日一策">
              <div className="ornate-card filter-panel">
                <div>
                  <div className="panel-heading-row">
                    <h2 className="panel-title">
                      <span className="panel-dot" />
                      煩惱錦囊 · 按當下情境尋策
                    </h2>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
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
                      placeholder="搜尋關鍵詞：如「拒絕」「讚美」「曖昧」「上司」「信任」「小人」…"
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
                        onClick={() => setPillFilter(pill)}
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
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`book-tab-btn ${bookFilter === tab.id ? 'active' : ''}`}
                      onClick={() => setBookFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <aside className="slip-card ornate-corners">
                <div>
                  <div className="slip-header">
                    <span>今日一策 · 抽箋（{slipIndex + 1}/{DAILY_SLIPS.length}）</span>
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

                <button
                  type="button"
                  className="slip-link"
                  onClick={() => handleOpenChapter(activeSlip.id)}
                >
                  閱讀此篇完整解讀 →
                </button>
              </aside>
            </section>

            <div className="gold-divider">
              <span className="gold-divider-diamond" />
            </div>

            {/* Chapter Catalog Grid */}
            <section aria-labelledby="catalog-heading">
              <div className="section-head">
                <div>
                  <div className="section-kicker">
                    EXPANDED EDITION · 鬼谷子與六韜精選十篇
                  </div>
                  <h2 id="catalog-heading" className="section-title">
                    精讀策論書目
                  </h2>
                </div>
                <span className="section-hint">
                  點選卡片進入精讀，或直接按篇名旁揚聲器聽廣東話讀音
                </span>
              </div>

              {filteredChapters.length === 0 ? (
                <div
                  className="ornate-card"
                  style={{ padding: '44px', textAlign: 'center', color: 'var(--ink-muted)' }}
                >
                  找不到符合「{searchQuery || pillFilter}」的策論，請試用其他關鍵詞或切換回「全部典籍」。
                </div>
              ) : (
                <div className="chapter-grid">
                  {filteredChapters.map((chapter) => (
                    <ChapterCard
                      key={chapter.id}
                      chapter={chapter}
                      speakingId={speakingId}
                      onSpeak={handleSpeak}
                      onOpen={handleOpenChapter}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Museum & Heritage Gallery */}
            <HeritageGallery onOpenChapter={handleOpenChapter} />
          </div>
        ) : (
          <ArticleView
            chapter={activeChapter}
            speakingId={speakingId}
            onSpeak={handleSpeak}
            onGoHome={handleGoHome}
            onOpenChapter={handleOpenChapter}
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
            畫作與古蹟影像來源：北宋王希孟《千里江山圖》（北京故宮博物院藏，公共領域）、北宋郭熙《早春圖》與范寬《溪山行旅圖》（台北故宮博物院藏，公共領域）、南宋馬遠《山徑春行圖》與《高士觀梅圖》（公共領域）、元代黃公望《富春山居圖》（公共領域）、《清明上河圖》（CC0）、戰國清華竹簡（公共領域）、蘇州拙政園（CC BY-SA 4.0）、長沙岳麓書院（CC BY 2.0）、北京故宮角樓（CC BY-SA 3.0），以及本站訂製水墨策論插畫。
          </div>
        </div>
      </footer>

      <AudioToast toast={toast} />
    </div>
  );
}
