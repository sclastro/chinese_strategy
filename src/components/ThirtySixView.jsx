import { useState, useMemo } from 'react';
import { THIRTY_SIX_CARDS, THIRTY_SIX_CATEGORIES } from '../data/thirtySix';
import { SpeakerIcon } from './SpeakerButton';

export function ThirtySixView({ embedded = false, speakingId, onSpeak, onNavigate }) {
  const [category, setCategory] = useState('全部錦囊');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return THIRTY_SIX_CARDS.filter((c) => {
      if (category !== '全部錦囊' && c.category !== category) return false;
      if (!q) return true;
      return `${c.name} ${c.number} ${c.essence} ${c.modernUse} ${c.counter} ${c.jyutping}`
        .toLowerCase()
        .includes(q);
    });
  }, [category, query]);

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  const controlsBlock = (
    <div className="glossary-controls">
      <div className="search-row" style={{ marginBottom: 0, flex: '1 1 250px' }}>
        <input
          type="text"
          id="thirtysix-search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜尋計名或情境：如「止損」「曖昧」「脫殼」「談判」…"
          aria-label="搜尋三十六計速查卡"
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

      <div className="pill-wrap">
        {THIRTY_SIX_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`pill-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className={embedded ? 'fade-up' : 'subpage-wrap fade-up'}
      style={embedded ? { marginTop: '18px' } : undefined}
      aria-labelledby={embedded ? undefined : 'thirtysix-heading'}
    >
      {!embedded ? (
        <>
          <div className="article-topbar">
            <a href="#/library" className="back-btn" onClick={(e) => handleLink(e, '#/library')}>
              ← 返回典籍書閣
            </a>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              精選 {THIRTY_SIX_CARDS.length} 計 · 一分鐘情境速查卡
            </span>
          </div>

          <div className="ornate-frame ornate-corners glossary-hero">
            <div className="eyebrow" style={{ marginBottom: '10px' }}>
              <span className="eyebrow-line" />
              <span>THIRTY-SIX STRATAGEMS · 錦囊速查館</span>
            </div>
            <h1 id="thirtysix-heading" className="article-title" style={{ marginBottom: '10px' }}>
              《三十六計》精選十二計速查卡
            </h1>
            <p style={{ margin: '0 0 20px', fontSize: '0.94rem', color: 'var(--ink-secondary)', maxWidth: '720px' }}>
              化繁為簡，每計一分鐘讀懂核心精髓、現代正用與一眼識破反制法——附香港廣東話讀音與對應長篇策論連結，方便日常隨時翻查自保。
            </p>
            {controlsBlock}
          </div>
        </>
      ) : (
        <div className="ornate-card" style={{ padding: '18px 20px' }}>
          {controlsBlock}
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className="ornate-card"
          style={{ padding: '40px', textAlign: 'center', color: 'var(--ink-muted)', marginTop: '20px' }}
        >
          找不到符合「{query}」的錦囊計策。
        </div>
      ) : (
        <div className="thirtysix-grid">
          {filtered.map((card) => {
            const tokenId = `strat-${card.id}`;
            const isSpeaking = speakingId === tokenId;
            return (
              <article
                key={card.id}
                id={`strat-card-${card.id}`}
                className="ornate-card ornate-corners thirtysix-card"
              >
                <div>
                  <div className="thirtysix-head">
                    <div>
                      <div className="thirtysix-meta">
                        <span className="mini-tag">{card.category}</span>
                        <span className="thirtysix-num">{card.number}</span>
                      </div>
                      <h2 className="thirtysix-name">{card.name}</h2>
                    </div>
                    <button
                      type="button"
                      id={`btn-strat-audio-${card.id}`}
                      className={`speak-pill ${isSpeaking ? 'speaking' : ''}`}
                      onClick={() =>
                        onSpeak({
                          tokenId,
                          audioId: card.audioId,
                          word: card.name,
                          jyutping: card.jyutping,
                          homophone: card.homophone,
                          ttsFallbackText: card.name,
                        })
                      }
                    >
                      <SpeakerIcon size={13} />
                      <span>粵音</span>
                    </button>
                  </div>

                  <div className="glossary-phonetic-row" style={{ marginBottom: '12px' }}>
                    <span className="jyutping-badge">{card.jyutping}</span>
                  </div>

                  <p className="thirtysix-essence">「{card.essence}」</p>

                  <div className="thirtysix-block thirtysix-use">
                    <div className="thirtysix-block-label">✓ 現代正用</div>
                    <p>{card.modernUse}</p>
                  </div>

                  <div className="thirtysix-block thirtysix-counter">
                    <div className="thirtysix-block-label-red">◈ 一眼識破與反制</div>
                    <p>{card.counter}</p>
                  </div>
                </div>

                <div className="glossary-item-foot">
                  <a
                    href={`#/chapter/${card.linkedChapterId}`}
                    className="read-cta"
                    onClick={(e) => handleLink(e, `#/chapter/${card.linkedChapterId}`)}
                  >
                    {card.linkedLabel} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
