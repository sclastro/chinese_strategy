import { useState, useMemo, useRef, useEffect } from 'react';
import { PRESCRIPTIONS, RX_CATEGORIES } from '../data/prescriptions';
import { CHAPTERS } from '../data/chapters';
import { copyTextToClipboard } from '../utils/clipboard';
import { ToolkitTabs } from './ToolkitTabs';

export function PrescriptionView({ onNavigate }) {
  const [category, setCategory] = useState('全部處方');
  const [selectedId, setSelectedId] = useState(PRESCRIPTIONS[0].id);
  const [copyState, setCopyState] = useState({ id: null, status: 'idle' });
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const visibleList = useMemo(() => {
    if (category === '全部處方') return PRESCRIPTIONS;
    return PRESCRIPTIONS.filter((item) => item.category === category);
  }, [category]);

  const activeRx = useMemo(() => {
    const inVisible = visibleList.find((item) => item.id === selectedId);
    return inVisible || visibleList[0] || PRESCRIPTIONS[0];
  }, [visibleList, selectedId]);

  const mainChapter = CHAPTERS.find((c) => c.id === activeRx.mainId);
  const supportChapter = CHAPTERS.find((c) => c.id === activeRx.supportId);

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  const handlePickRx = (rxId, btnEl) => {
    if (btnEl && typeof btnEl.blur === 'function') {
      btnEl.blur();
    }
    setSelectedId(rxId);
    setCopyState({ id: null, status: 'idle' });
  };

  const handleCopyGolden = async () => {
    const text = `【${activeRx.pain}】\n應對金句：${activeRx.goldenLine}\n—— 華夏策略學・痛點處方籤`;
    const ok = await copyTextToClipboard(text);
    const targetId = activeRx.id;
    setCopyState({ id: targetId, status: ok ? 'ok' : 'fail' });
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopyState((curr) =>
        curr.id === targetId ? { id: null, status: 'idle' } : curr
      );
    }, 2400);
  };

  return (
    <section className="subpage-wrap fade-up" aria-labelledby="rx-heading">
      <div className="article-topbar">
        <a href="#/" className="back-btn" onClick={(e) => handleLink(e, '#/')}>
          ← 返回首頁總覽
        </a>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          實戰解憂 · {PRESCRIPTIONS.length} 帖都市處方一鍵配策
        </span>
      </div>

      <ToolkitTabs activeTab="rx" onNavigate={onNavigate} />

      <div className="ornate-frame ornate-corners glossary-hero">
        <div className="eyebrow" style={{ marginBottom: '10px' }}>
          <span className="eyebrow-line" />
          <span>STRATEGY PRESCRIPTIONS · 痛點處方籤</span>
        </div>
        <h1 id="rx-heading" className="article-title" style={{ marginBottom: '10px' }}>
          當下困擾・一鍵開方配策
        </h1>
        <p
          style={{
            margin: '0 0 18px',
            fontSize: '0.94rem',
            color: 'var(--ink-secondary)',
            maxWidth: '720px',
          }}
        >
          挑選最貼近你此刻處境的職場、感情、家庭親子或交友難題，即刻開出一帖「主策 1 篇 ＋ 輔策 1 篇 ＋ 即用高情商金句」，不必翻遍全書亦能從容破局。
        </p>

        <div className="pill-wrap" role="tablist" aria-label="處方分類">
          {RX_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              id={`rx-cat-${cat}`}
              role="tab"
              aria-selected={category === cat}
              className={`pill-btn ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setCopyState({ id: null, status: 'idle' });
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="rx-layout">
        {/* Left (Desktop) / Top Horizontal Swipe Rail (Mobile & Fold): Pain-Point Selector */}
        <div className="rx-list-wrap">
          <div className="rx-swipe-hint">
            ← 左右滑動挑選困擾（共 {visibleList.length} 帖），下方即時開方 →
          </div>
          <div className="rx-list" role="listbox" aria-label="選擇你的當下困擾">
            {visibleList.map((item, idx) => {
              const isSelected = item.id === activeRx.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`btn-pick-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                  className={`rx-pick-btn ${isSelected ? 'active' : ''}`}
                  onClick={(e) => handlePickRx(item.id, e.currentTarget)}
                >
                  <div className="rx-pick-meta">
                    <span className="rx-pick-num">第 {idx + 1} 帖</span>
                    <span className="mini-tag">{item.category}</span>
                  </div>
                  <div className="rx-pick-title">{item.pain}</div>
                  <div className="rx-pick-tag">{item.tag}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right (Desktop) / Immediately Below Rail (Mobile & Fold): Active Prescription Scroll */}
        <article
          id="rx-detail-panel"
          key={activeRx.id}
          className="ornate-frame ornate-corners rx-detail-card scroll-anchor fade-up"
          aria-live="polite"
        >
          <div className="rx-detail-head">
            <span className="seal-solid rx-seal">處方</span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="rx-detail-kicker">
                {activeRx.category} · {activeRx.tag}
              </div>
              <h2 className="rx-detail-title">{activeRx.pain}</h2>
            </div>
          </div>

          <div className="rx-diagnosis-box">
            <span className="section-label-red" style={{ marginBottom: '6px', display: 'inline-block' }}>
              一、病根診斷
            </span>
            <p className="rx-diagnosis-text">{activeRx.diagnosis}</p>
          </div>

          {/* Primary & Supporting Paired Chapters */}
          <div className="rx-pair-grid">
            {mainChapter && (
              <a
                href={`#/chapter/${mainChapter.id}`}
                id="rx-link-main"
                className="ornate-card rx-chapter-link rx-chapter-main"
                onClick={(e) => handleLink(e, `#/chapter/${mainChapter.id}`)}
              >
                <div className="rx-role-row">
                  <span className="seal-solid rx-role-badge">主策</span>
                  <span className="rx-book-sub">{mainChapter.book}</span>
                </div>
                <div className="rx-chapter-name">{mainChapter.title}</div>
                <p className="rx-chapter-why">{activeRx.mainWhy}</p>
                <span className="read-cta">精讀主策 →</span>
              </a>
            )}

            {supportChapter && (
              <a
                href={`#/chapter/${supportChapter.id}`}
                id="rx-link-support"
                className="ornate-card rx-chapter-link rx-chapter-support"
                onClick={(e) => handleLink(e, `#/chapter/${supportChapter.id}`)}
              >
                <div className="rx-role-row">
                  <span className="seal-outline rx-role-badge">輔策</span>
                  <span className="rx-book-sub">{supportChapter.book}</span>
                </div>
                <div className="rx-chapter-name">{supportChapter.title}</div>
                <p className="rx-chapter-why">{activeRx.supportWhy}</p>
                <span className="read-cta">搭配閱讀 →</span>
              </a>
            )}
          </div>

          {/* Copyable High-EQ Golden Sentence */}
          <div className="rx-golden-box">
            <div className="rx-golden-head">
              <span className="section-label-green">二、即用高情商應對金句</span>
              <button
                type="button"
                id="btn-copy-rx-golden"
                className="status-pill-btn active-celadon"
                onClick={handleCopyGolden}
              >
                {copyState.id === activeRx.id && copyState.status === 'ok'
                  ? '✓ 已複製金句'
                  : copyState.id === activeRx.id && copyState.status === 'fail'
                    ? '未能自動複製，請長按選取'
                    : '複製金句'}
              </button>
            </div>
            <p className="rx-golden-quote">{activeRx.goldenLine}</p>
          </div>

          {/* Today Micro-Action */}
          <div className="practice-box" style={{ marginTop: '18px' }}>
            <span className="panel-dot" style={{ marginTop: '9px', flexShrink: 0 }} />
            <div>
              <strong>今日即做微行動：</strong>
              {activeRx.todayStep}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
