import { useState, useRef, useEffect } from 'react';
import { CHAPTERS } from '../data/chapters';
import { QUOTE_SOURCES } from '../data/quoteSources';
import { InlineSpeakerButton, SpeakerIcon } from './SpeakerButton';
import { AudioBriefingPlayer } from './AudioBriefingPlayer';
import { assetUrl } from '../utils/assetUrl';

function getSmartRelatedChapters(current) {
  const currentIdx = CHAPTERS.findIndex((c) => c.id === current.id);
  const nextChapter = CHAPTERS[(currentIdx + 1) % CHAPTERS.length];

  const scored = CHAPTERS.filter((c) => c.id !== current.id).map((c) => {
    const sharedPills = c.pills.filter((p) => current.pills.includes(p)).length;
    const isNext = c.id === nextChapter.id ? 2 : 0;
    const crossBookBonus = c.bookId !== current.bookId ? 0.5 : 0;
    return { item: c, score: sharedPills * 2 + isNext + crossBookBonus };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.item);
}

export function ArticleView({
  chapter,
  speakingId,
  isBookmarked,
  isRead,
  note,
  onToggleBookmark,
  onToggleRead,
  onSaveNote,
  onSpeak,
  onNavigate,
}) {
  const [scenario, setScenario] = useState('career');
  const [activeGloss, setActiveGloss] = useState(
    () => Object.keys(chapter.glossary)[0] || null
  );
  const quickJumpRef = useRef(null);

  useEffect(() => {
    const container = quickJumpRef.current;
    if (!container) return;
    const activeEl = container.querySelector('.jump-pill.active');
    if (activeEl) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
    }
  }, [chapter.id]);

  const sc = chapter.scenarios[scenario];
  const ta = chapter.titleAudio;
  const activeG = activeGloss ? chapter.glossary[activeGloss] : null;
  const otherChapters = getSmartRelatedChapters(chapter);
  const sameBookChapters = CHAPTERS.filter((c) => c.bookId === chapter.bookId);
  const sameBookIdx = sameBookChapters.findIndex((c) => c.id === chapter.id);
  const prevInBook = sameBookIdx > 0 ? sameBookChapters[sameBookIdx - 1] : null;
  const nextInBook =
    sameBookIdx >= 0 && sameBookIdx + 1 < sameBookChapters.length
      ? sameBookChapters[sameBookIdx + 1]
      : null;

  const titleTokenId = `article-title-${chapter.id}`;
  const fullQuoteTokenId = `article-full-${chapter.id}`;

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <article className="article-page fade-up">
      {/* Top Breadcrumb & Same-Book Quick Chapter Bar */}
      <div className="article-topbar">
        <a
          href={`#/book/${chapter.bookId}`}
          id="btn-back-home"
          className="back-btn"
          onClick={(e) => handleLink(e, `#/book/${chapter.bookId}`)}
        >
          ← 返回本卷書目（{sameBookChapters.length} 篇）
        </a>

        <div
          ref={quickJumpRef}
          className="quick-jump"
          aria-label="同卷快速切換篇章（可左右滑動）"
        >
          {sameBookChapters.map((item) => (
            <a
              key={item.id}
              href={`#/chapter/${item.id}`}
              className={`jump-pill ${item.id === chapter.id ? 'active' : ''}`}
              onClick={(e) => handleLink(e, `#/chapter/${item.id}`)}
            >
              {item.shortTitle || item.title.replace(/第.+/, '')}
            </a>
          ))}
        </div>
      </div>

      {/* Article Hero Scroll */}
      <section className="ornate-frame ornate-corners article-hero">
        <div className="article-hero-text">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <a
              href={`#/book/${chapter.bookId}`}
              className="mini-tag mini-tag-link"
              style={{ fontWeight: 600 }}
              onClick={(e) => handleLink(e, `#/book/${chapter.bookId}`)}
            >
              {chapter.book}
            </a>
            <span
              style={{
                fontSize: '0.8rem',
                color: 'var(--ink-muted)',
                letterSpacing: '0.12em',
              }}
            >
              {chapter.volume}
            </span>
          </div>

          <div className="article-title-wrap">
            <h1 className="article-title">{chapter.title}</h1>
            <button
              type="button"
              id="btn-speak-title"
              className={`speak-pill ${speakingId === titleTokenId ? 'speaking' : ''}`}
              onClick={() =>
                onSpeak({
                  tokenId: titleTokenId,
                  audioId: ta.audioId,
                  word: ta.word,
                  jyutping: ta.jyutping,
                  homophone: ta.homophone,
                  ttsFallbackText: ta.tts,
                })
              }
            >
              <SpeakerIcon size={14} />
              <span>
                {ta.word} · {ta.jyutping}
              </span>
            </button>
          </div>

          <div className="article-action-row">
            <button
              type="button"
              id="btn-article-bookmark"
              className={`status-pill-btn ${isBookmarked ? 'active-gold' : ''}`}
              onClick={() => onToggleBookmark(chapter.id)}
            >
              <span>{isBookmarked ? '★ 已收藏策論' : '☆ 收藏策論'}</span>
            </button>
            <button
              type="button"
              id="btn-article-read"
              className={`status-pill-btn ${isRead ? 'active-celadon' : ''}`}
              onClick={() => onToggleRead(chapter.id)}
            >
              <span>{isRead ? '✓ 已標記已讀' : '標記已讀'}</span>
            </button>
          </div>

          <p className="article-hook">「{chapter.hook}」</p>

          <div className="tag-row">
            {chapter.pills.map((pill) => (
              <a
                key={pill}
                href={`#/pill/${encodeURIComponent(pill)}`}
                className="mini-tag mini-tag-link"
                onClick={(e) =>
                  handleLink(e, `#/pill/${encodeURIComponent(pill)}`)
                }
              >
                #{pill}
              </a>
            ))}
          </div>
        </div>

        <div className="article-hero-art">
          <div className="hero-painting-wrap">
            <img
              src={assetUrl(chapter.image)}
              alt={chapter.imageTitle}
              className="hero-painting"
            />
            <div className="hero-painting-veil">
              <p className="painting-caption-title">{chapter.imageTitle}</p>
              <p className="painting-caption-sub">{chapter.imageCredit}</p>
            </div>
          </div>

          <aside className="hero-bookmark-rail" aria-hidden="true">
            <span className="vertical-text bookmark-phrase">{chapter.book}</span>
            <span
              className="seal-solid"
              style={{ padding: '6px 5px', fontSize: '0.76rem' }}
            >
              精<br />讀
            </span>
          </aside>
        </div>
      </section>

      {/* 30-Second Hong Kong Cantonese Audio Briefing Player */}
      <AudioBriefingPlayer
        key={`brief-${chapter.id}`}
        chapterId={chapter.id}
        chapterTitle={chapter.title}
      />

      {/* Split Reading Room: Original Quote + Cantonese Audio | Elegant Translation */}
      <section className="reading-split">
        <div className="ornate-card ornate-corners reading-box">
          <div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <span className="section-label-red">一、原典精選</span>
              <button
                type="button"
                id="btn-speak-full-quote"
                className={`speak-pill ${speakingId === fullQuoteTokenId ? 'speaking' : ''}`}
                onClick={() =>
                  onSpeak({
                    tokenId: fullQuoteTokenId,
                    audioId: chapter.quoteAudioId,
                    word: `${chapter.title} · 原典全句`,
                    jyutping: '粵語朗讀',
                    homophone: '',
                    ttsFallbackText: chapter.fullQuoteTTS,
                  })
                }
              >
                <SpeakerIcon size={14} />
                <span>粵語朗讀全句</span>
              </button>
            </div>

            <div className="quote-frame">
              <p className="quote-text">
                {chapter.quoteSegments.map((seg, idx) => {
                  if (!seg.glossKey) {
                    return <span key={idx}>{seg.text}</span>;
                  }
                  const g = chapter.glossary[seg.glossKey];
                  const tokenId = `gloss-${chapter.id}-${seg.glossKey}`;
                  return (
                    <span key={idx} className="gloss-token">
                      <button
                        type="button"
                        className={`gloss-word ${activeGloss === seg.glossKey ? 'active' : ''}`}
                        onClick={() =>
                          setActiveGloss(
                            activeGloss === seg.glossKey ? null : seg.glossKey
                          )
                        }
                        title="點選查看粵拼與白話釋義"
                      >
                        {seg.text}
                      </button>
                      <InlineSpeakerButton
                        id={`btn-gloss-speak-${seg.glossKey}`}
                        label={g.word}
                        jyutping={g.jyutping}
                        isSpeaking={speakingId === tokenId}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveGloss(seg.glossKey);
                          onSpeak({
                            tokenId,
                            audioId: g.audioId,
                            word: g.word,
                            jyutping: g.jyutping,
                            homophone: g.homophone,
                            ttsFallbackText: g.tts,
                          });
                        }}
                      />
                    </span>
                  );
                })}
              </p>

              {(() => {
                const sources = chapter.quoteSources || QUOTE_SOURCES[chapter.id];
                if (!sources || sources.length === 0) return null;
                if (sources.length === 1 && !sources[0].excerpt) {
                  return (
                    <div className="quote-sources-box" id="quote-sources-box">
                      <p className="quote-source-single">
                        ── 出自{sources[0].source}
                      </p>
                    </div>
                  );
                }
                return (
                  <div className="quote-sources-box" id="quote-sources-box">
                    <div className="quote-sources-heading">原典出處明細</div>
                    <ul className="quote-sources-list">
                      {sources.map((item, sIdx) => (
                        <li key={sIdx} className="quote-source-item">
                          {item.excerpt && (
                            <span className="quote-source-excerpt">{item.excerpt}</span>
                          )}
                          <span className="quote-source-ref">── {item.source}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })()}
            </div>

            {activeG ? (
              <div className="gloss-card">
                <div className="gloss-header">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span className="gloss-word-title">{activeG.word}</span>
                    <span className="jyutping-badge">{activeG.jyutping}</span>
                    <span className="homophone-note">
                      近音「{activeG.homophone}」
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`speak-pill ${speakingId === `gloss-${chapter.id}-${activeGloss}` ? 'speaking' : ''}`}
                    onClick={() =>
                      onSpeak({
                        tokenId: `gloss-${chapter.id}-${activeGloss}`,
                        audioId: activeG.audioId,
                        word: activeG.word,
                        jyutping: activeG.jyutping,
                        homophone: activeG.homophone,
                        ttsFallbackText: activeG.tts,
                      })
                    }
                  >
                    <SpeakerIcon size={13} />
                    <span>廣東話發音</span>
                  </button>
                </div>
                <p className="gloss-meaning">{activeG.meaning}</p>
              </div>
            ) : (
              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--ink-muted)',
                  marginTop: '14px',
                }}
              >
                提示：點選難字旁的揚聲器可聽廣東話讀音，點選字詞可展開粵拼與釋義。
              </p>
            )}
          </div>
        </div>

        <div className="ornate-card ornate-corners reading-box">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="section-label-green">二、雅譯與底層心法</span>
            <p className="translation-text">{chapter.translation}</p>

            <div className="history-note">
              <strong className="font-serif" style={{ color: '#8a622a' }}>
                典籍淵源：
              </strong>
              {chapter.historyNote}
            </div>
          </div>

          <div className="boundary-box">
            <span
              className="seal-outline"
              style={{
                padding: '3px 7px',
                fontSize: '0.74rem',
                flexShrink: 0,
                marginTop: '2px',
              }}
            >
              正道
            </span>
            <div>
              <strong style={{ color: 'var(--ink-primary)' }}>
                策略邊界：
              </strong>
              {chapter.boundary}
            </div>
          </div>
        </div>
      </section>

      {/* Optional 1-Minute Historical Story Theater */}
      {chapter.storyTheater && (
        <section
          className="ornate-card ornate-corners story-theater-card"
          aria-label="一分鐘歷史小劇場"
        >
          <div className="story-theater-head">
            <span className="seal-solid story-theater-seal">典故</span>
            <div>
              <div className="story-theater-kicker">
                HISTORICAL SCENE · 一分鐘歷史小劇場
              </div>
              <h2 className="story-theater-title">
                {chapter.storyTheater.title}
              </h2>
            </div>
          </div>
          <p className="story-theater-body">{chapter.storyTheater.body}</p>
        </section>
      )}

      {/* Interactive 4-Realm Tactical Application */}
      <section className="ornate-card ornate-corners scenario-panel">
        <div className="scenario-head">
          <div>
            <div className="section-label-green" style={{ marginBottom: '4px' }}>
              三、當代情境實踐
            </div>
            <h2 className="section-title" style={{ fontSize: '1.48rem' }}>
              一理通四境：現代應用拆解
            </h2>
          </div>

          <div className="scenario-tabs" role="tablist" aria-label="實戰場景切換">
            {['career', 'love', 'friendship', 'family'].map((key) => {
              const tabItem = chapter.scenarios[key];
              if (!tabItem) return null;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`tab-scenario-${key}`}
                  aria-selected={scenario === key}
                  className={`scenario-tab ${scenario === key ? 'active' : ''}`}
                  onClick={() => setScenario(key)}
                >
                  {tabItem.label}
                </button>
              );
            })}
          </div>
        </div>

        <div key={scenario} className="scenario-body-wrap">
          <div className="scenario-tag">{sc.tag}</div>
          <h3 className="scenario-headline">{sc.headline}</h3>
          <p className="scenario-text">{sc.body}</p>

          {sc.leadershipTip && (
            <div className="realm-extra-box realm-extra-leadership">
              <span className="seal-solid realm-extra-seal">帶隊</span>
              <div>
                <div className="realm-extra-title">主管與團隊領導視角</div>
                <p className="realm-extra-text">{sc.leadershipTip}</p>
              </div>
            </div>
          )}

          {sc.innerCalmTip && (
            <div className="realm-extra-box realm-extra-calm">
              <span className="seal-outline realm-extra-seal">修心</span>
              <div>
                <div className="realm-extra-title">自我修持與情緒定力</div>
                <p className="realm-extra-text">{sc.innerCalmTip}</p>
              </div>
            </div>
          )}

          {sc.dialogue && (
            <div className="dialogue-compare-grid" aria-label="實戰對話對照">
              <div className="dialogue-card dialogue-card-avoid">
                <div className="dialogue-label dialogue-label-avoid">
                  <span>✕</span> 常見踩坑說法
                </div>
                <p className="dialogue-quote">{sc.dialogue.avoid}</p>
              </div>
              <div className="dialogue-card dialogue-card-better">
                <div className="dialogue-label dialogue-label-better">
                  <span>✓</span> 策略高情商說法
                </div>
                <p className="dialogue-quote">{sc.dialogue.better}</p>
              </div>
            </div>
          )}

          <div className="practice-box">
            <span
              className="panel-dot"
              style={{ marginTop: '9px', flexShrink: 0 }}
            />
            <div>
              <strong>今日微練習：</strong>
              {sc.action}
            </div>
          </div>
        </div>
      </section>

      {/* Private Local Reflection Notepad */}
      <section className="ornate-card note-pad-card" aria-labelledby="note-heading">
        <div className="note-pad-head">
          <div>
            <div className="section-label-green" style={{ marginBottom: '2px' }}>
              四、私人修習筆記
            </div>
            <h2 id="note-heading" className="note-pad-title">
              記下你的實踐心得（僅儲存於你的瀏覽器本機）
            </h2>
          </div>
          {note && note.trim() && (
            <span className="note-saved-badge">✓ 已自動儲存</span>
          )}
        </div>
        <textarea
          id="article-private-note"
          className="note-textarea"
          rows={3}
          value={note || ''}
          onChange={(e) => onSaveNote(chapter.id, e.target.value)}
          placeholder={`寫下你把〈${chapter.title}〉應用在職場、感情或交友後的觀察與收穫…`}
        />
      </section>

      {/* Same-Book Sequential Prev / Next Navigation */}
      {(prevInBook || nextInBook) && (
        <nav className="chapter-seq-nav" aria-label="同卷順讀上下篇">
          {prevInBook ? (
            <a
              href={`#/chapter/${prevInBook.id}`}
              id="btn-chapter-prev"
              className="ornate-card chapter-seq-link chapter-seq-prev"
              onClick={(e) => handleLink(e, `#/chapter/${prevInBook.id}`)}
            >
              <span className="chapter-seq-dir">← 上一篇（同卷順讀）</span>
              <span className="chapter-seq-title">{prevInBook.title}</span>
            </a>
          ) : (
            <div />
          )}
          {nextInBook ? (
            <a
              href={`#/chapter/${nextInBook.id}`}
              id="btn-chapter-next"
              className="ornate-card chapter-seq-link chapter-seq-next"
              onClick={(e) => handleLink(e, `#/chapter/${nextInBook.id}`)}
            >
              <span className="chapter-seq-dir">下一篇（同卷順讀） →</span>
              <span className="chapter-seq-title">{nextInBook.title}</span>
            </a>
          ) : (
            <div />
          )}
        </nav>
      )}

      {/* Smart Related Chapters */}
      <section aria-label="延伸閱讀">
        <div
          style={{
            fontSize: '0.78rem',
            letterSpacing: '0.2em',
            color: 'var(--ink-muted)',
            marginBottom: '14px',
          }}
        >
          延伸閱讀 · 相關策論推薦
        </div>
        <div className="related-grid">
          {otherChapters.map((other) => (
            <a
              key={other.id}
              href={`#/chapter/${other.id}`}
              className="ornate-card related-btn"
              onClick={(e) => handleLink(e, `#/chapter/${other.id}`)}
            >
              <div
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--celadon-mid)',
                  marginBottom: '4px',
                }}
              >
                {other.book}
              </div>
              <div
                className="font-serif"
                style={{
                  fontSize: '1.06rem',
                  fontWeight: 700,
                  color: '#16221f',
                  marginBottom: '6px',
                }}
              >
                {other.title}
              </div>
              <div
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--ink-muted)',
                  lineHeight: 1.6,
                }}
              >
                {other.tagline}
              </div>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
