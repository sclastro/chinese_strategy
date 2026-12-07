import { ALL_PILLS, CHAPTERS } from '../data/chapters';
import { THIRTY_SIX_CARDS } from '../data/thirtySix';
import { ChapterCard } from './ChapterCard';
import { ThirtySixView } from './ThirtySixView';

const BOOK_META = {
  all: {
    kicker: 'UNIFIED LIBRARY · 典籍書閣總覽',
    title: '全部古典精讀策論',
    desc: '彙集八部古典策略與修心典籍共 50 篇完整長篇策論；點選上方書籤即可切換單部典籍或《三十六計》速查卡。',
  },
  guiguzi: {
    kicker: 'GUIGUZI · 戰國縱橫家鼻祖',
    title: '《鬼谷子》精讀專卷',
    desc: '涵蓋捭闔、反應、內楗、抵巇、飛箝、忤合、揣摩、權篇與決篇九大核心縱橫溝通與抉擇心法。',
  },
  liutao: {
    kicker: 'LIU TAO · 姜太公治世兵法',
    title: '《六韜》精讀專卷',
    desc: '涵蓋文師、六守、盈虛、上賢、發啟、文伐、論將、勵軍與林戰九篇治世、自律與帶隊領導智慧。',
  },
  sunzi: {
    kicker: 'SUN TZU · 兵學聖典',
    title: '《孫子兵法》精讀專卷',
    desc: '完整涵蓋始計、作戰、謀攻、虛實、軍爭、九變與用間七大核心兵學框架——從先勝廟算到止損權變與情報先知。',
  },
  zhanguoce: {
    kicker: 'HISTORICAL PERSUASION · 歷史說服現場',
    title: '《戰國策・韓非子》說服案例專欄',
    desc: '以七篇真實歷史小劇場拆解委婉納諫、柔情破冰、遠見布局、底線氣節、見好就收與與時俱進的處世精髓。',
  },
  xiuxin: {
    kicker: 'CULTIVATION & RESILIENCE · 修心格局專卷',
    title: '《道德經・曾國藩家書》修心專卷',
    desc: '結合老子「上善若水、知止不殆」與曾國藩「結硬寨打呆仗、花未全開月未圓」，修得穿越順逆境的厚德定力。',
  },
  yijing: {
    kicker: 'I CHING & TEN WINGS · 卦爻時位與十翼總綱',
    title: '《易經・易傳》處世專卷',
    desc: '去玄學化、不談占卜，橫跨六卦本經與《易傳・繫辭》十翼精髓：乾龍、坤霜、謙卦、否泰、家人，並深讀藏器待時、窮變通久、六辭觀心、同心樞機與三陳九卦。',
  },
  shijian: {
    kicker: 'SHIJI & ZIZHI TONGJIAN · 真實人物成敗鑑鏡',
    title: '《史記・資治通鑑》人物成敗專欄',
    desc: '以四篇史傳經典人物小劇場，拆解張良忍辱、將相大局、蕭何識才與范蠡功成身退的真實人生進退。',
  },
  thirtysix: {
    kicker: 'THIRTY-SIX STRATAGEMS · 錦囊速查專卷',
    title: '《三十六計》精選十二計速查卡',
    desc: '一分鐘讀懂每計精髓、現代正用與一眼識破反制法，附香港廣東話讀音與對應長篇連結。',
  },
  saved: {
    kicker: 'MY BOOKMARKS · 私人藏書閣',
    title: '★ 我的收藏策論',
    desc: '僅儲存於你的瀏覽器本機；點擊任何策論卡片右上角「☆」即可隨時增刪收藏。',
  },
};

export function LibraryView({
  bookFilter,
  pillFilter,
  searchQuery,
  readingState,
  speakingId,
  onSelectBook,
  onSelectPill,
  onSearchChange,
  onResetFilters,
  onToggleBookmark,
  onSpeak,
  onNavigate,
}) {
  const guiguziCount = CHAPTERS.filter((c) => c.bookId === 'guiguzi').length;
  const liutaoCount = CHAPTERS.filter((c) => c.bookId === 'liutao').length;
  const sunziCount = CHAPTERS.filter((c) => c.bookId === 'sunzi').length;
  const zhanguoceCount = CHAPTERS.filter((c) => c.bookId === 'zhanguoce').length;
  const xiuxinCount = CHAPTERS.filter((c) => c.bookId === 'xiuxin').length;
  const yijingCount = CHAPTERS.filter((c) => c.bookId === 'yijing').length;
  const shijianCount = CHAPTERS.filter((c) => c.bookId === 'shijian').length;
  const savedCount = readingState.bookmarks.filter((id) =>
    CHAPTERS.some((c) => c.id === id)
  ).length;
  const readCount = readingState.readIds.filter((id) =>
    CHAPTERS.some((c) => c.id === id)
  ).length;

  const bookTabs = [
    { id: 'all', label: `全部長篇（${CHAPTERS.length}）` },
    { id: 'guiguzi', label: `鬼谷子（${guiguziCount}）` },
    { id: 'liutao', label: `六韜（${liutaoCount}）` },
    { id: 'sunzi', label: `孫子兵法（${sunziCount}）` },
    { id: 'zhanguoce', label: `戰國策・韓非子（${zhanguoceCount}）` },
    { id: 'xiuxin', label: `道德經・曾國藩（${xiuxinCount}）` },
    { id: 'yijing', label: `易經・易傳（${yijingCount}）` },
    { id: 'shijian', label: `史記・資治通鑑（${shijianCount}）` },
    { id: 'thirtysix', label: `三十六計（${THIRTY_SIX_CARDS.length} 計）` },
    { id: 'saved', label: `★ 已收藏（${savedCount}）` },
  ];

  const meta = BOOK_META[bookFilter] || BOOK_META.all;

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
    const quoteText = (ch.quoteSegments || []).map((seg) => seg.text || '').join('');
    const glossaryText = Object.values(ch.glossary || {})
      .map((g) => `${g.word || ''} ${g.meaning || ''}`)
      .join(' ');
    const haystack = [
      ch.book,
      ch.title,
      ch.tagline,
      ch.hook,
      quoteText,
      ch.translation,
      ch.historyNote || '',
      ch.storyTheater?.title || '',
      ch.storyTheater?.body || '',
      glossaryText,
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
      ch.scenarios.family?.headline || '',
      ch.scenarios.family?.body || '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="library-section"
      className="subpage-wrap fade-up"
      aria-labelledby="library-heading"
    >
      <div className="article-topbar">
        <a href="#/" className="back-btn" onClick={(e) => handleLink(e, '#/')}>
          ← 返回首頁總覽
        </a>
        <div className="progress-pill" id="reading-progress-pill">
          <span>已讀進度</span>
          <strong>
            {readCount} / {CHAPTERS.length} 篇
          </strong>
        </div>
      </div>

      {/* Prominent Top Book Selector Card — All 8 Classics Unified */}
      <div className="ornate-frame ornate-corners library-header-card">
        <div className="eyebrow" style={{ marginBottom: '10px' }}>
          <span className="eyebrow-line" />
          <span>{meta.kicker}</span>
        </div>
        <h1 id="library-heading" className="article-title" style={{ marginBottom: '8px' }}>
          {meta.title}
        </h1>
        <p className="library-header-desc">{meta.desc}</p>

        <div className="library-book-strip" role="tablist" aria-label="切換典籍專卷">
          {bookTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              id={`book-tab-${tab.id}`}
              role="tab"
              aria-selected={bookFilter === tab.id}
              className={`library-book-pill ${bookFilter === tab.id ? 'active' : ''}`}
              onClick={() => onSelectBook(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Situation Pills (shown for long-form classics) */}
        {bookFilter !== 'thirtysix' && (
          <div className="library-filter-zone">
            <div className="search-row" style={{ marginBottom: '10px' }}>
              <input
                type="text"
                id="strategy-search"
                className="search-input"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜尋原典金句、典故或情境：如「履霜」「藏器」「轉工」「逆鱗」「破冰」…"
                aria-label="搜尋策略篇章"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="清除搜尋"
                >
                  ×
                </button>
              )}
            </div>

            <div className="pill-wrap library-pill-rail" aria-label="按情境篩選">
              {ALL_PILLS.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  className={`pill-btn ${pillFilter === pill ? 'active' : ''}`}
                  onClick={() => onSelectPill(pill)}
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Unified Content Area: Either Thirty-Six Stratagems OR Chapter Grid */}
      {bookFilter === 'thirtysix' ? (
        <ThirtySixView
          embedded
          speakingId={speakingId}
          onSpeak={onSpeak}
          onNavigate={onNavigate}
        />
      ) : filteredChapters.length === 0 ? (
        <div
          className="ornate-card"
          style={{
            padding: '44px',
            textAlign: 'center',
            color: 'var(--ink-muted)',
            marginTop: '20px',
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
            onClick={onResetFilters}
          >
            重設篩選並顯示全部 {CHAPTERS.length} 篇
          </button>
        </div>
      ) : (
        <div style={{ marginTop: '22px' }}>
          <div className="library-result-meta">
            <span>共顯示 {filteredChapters.length} 篇策論</span>
            {pillFilter !== '全部錦囊' && (
              <button
                type="button"
                className="back-btn"
                onClick={() => onSelectPill('全部錦囊')}
              >
                清除情境「{pillFilter}」×
              </button>
            )}
          </div>
          <div className="chapter-grid">
            {filteredChapters.map((chapter) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                speakingId={speakingId}
                isBookmarked={readingState.bookmarks.includes(chapter.id)}
                isRead={readingState.readIds.includes(chapter.id)}
                onToggleBookmark={onToggleBookmark}
                onSpeak={onSpeak}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
