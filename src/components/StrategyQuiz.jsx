import { useState, useRef, useEffect } from 'react';
import { QUIZ_QUESTIONS, STRATEGY_ARCHETYPES } from '../data/quiz';
import { CHAPTERS } from '../data/chapters';
import { copyTextToClipboard } from '../utils/clipboard';
import { ToolkitTabs } from './ToolkitTabs';

function computeArchetype(answers) {
  const tally = { taigong: 0, guiguzi: 0, sunzi: 0, soft: 0 };
  const lastIndex = { taigong: -1, guiguzi: -1, sunzi: -1, soft: -1 };
  answers.forEach((key, idx) => {
    if (key && tally[key] !== undefined) {
      tally[key] += 1;
      lastIndex[key] = idx;
    }
  });

  // Sort fairly: higher count first; break exact ties by the user's most recent decisive choice
  const ranked = Object.keys(tally).sort((a, b) => {
    if (tally[b] !== tally[a]) return tally[b] - tally[a];
    return lastIndex[b] - lastIndex[a];
  });

  const primaryKey = ranked[0];
  const secondaryKey = ranked[1];
  const showSecondary = tally[secondaryKey] >= 2 || tally[secondaryKey] === tally[primaryKey];

  return {
    primary: STRATEGY_ARCHETYPES[primaryKey],
    secondary: showSecondary ? STRATEGY_ARCHETYPES[secondaryKey] : null,
  };
}

export function StrategyQuiz({ onNavigate }) {
  const [step, setStep] = useState(0); // 0..length-1 for questions, length for result
  const [answers, setAnswers] = useState([]);
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'ok' | 'fail'
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const total = QUIZ_QUESTIONS.length;
  const isFinished = step >= total;
  const currentQ = QUIZ_QUESTIONS[step];

  const handleSelect = (archetype, btnEl) => {
    if (btnEl && typeof btnEl.blur === 'function') {
      btnEl.blur();
    }
    const nextAnswers = [...answers];
    nextAnswers[step] = archetype;
    setAnswers(nextAnswers);
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleRestart = () => {
    setAnswers([]);
    setStep(0);
    setCopyStatus('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  if (isFinished) {
    const { primary: result, secondary } = computeArchetype(answers);
    const recommended = result.recommendedIds
      .map((id) => CHAPTERS.find((c) => c.id === id))
      .filter(Boolean);

    const handleShareCopy = async () => {
      const secondaryNote = secondary ? `（兼備「${secondary.title.split(' · ')[0]}」特質）` : '';
      const shareText = `我在「華夏策略學」測出我的策略原型是【${result.title}】${secondaryNote}——${result.subtitle}。\n一起來測測你的古典謀略性格：${window.location.origin}${window.location.pathname}#/quiz`;
      const ok = await copyTextToClipboard(shareText);
      setCopyStatus(ok ? 'ok' : 'fail');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 2600);
    };

    return (
      <section className="subpage-wrap fade-up" aria-labelledby="quiz-result-title">
        <div className="article-topbar">
          <a
            href="#/"
            className="back-btn"
            onClick={(e) => handleLink(e, '#/')}
          >
            ← 返回首頁總覽
          </a>
          <button
            type="button"
            className="jump-pill"
            onClick={handleRestart}
          >
            重新測驗 ↻
          </button>
        </div>

        <ToolkitTabs activeTab="quiz" onNavigate={onNavigate} />

        <div className="ornate-frame ornate-corners quiz-result-card">
          <div className="quiz-result-head">
            <div className="quiz-seal-wrap">
              <span className="seal-solid quiz-big-seal">{result.seal}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="eyebrow" style={{ marginBottom: '8px' }}>
                <span className="eyebrow-line" />
                <span>你的華夏策略原型</span>
              </div>
              <h1 id="quiz-result-title" className="quiz-result-title">
                {result.title}
              </h1>
              <p className="quiz-result-sub">{result.subtitle}</p>
              {secondary && (
                <div className="quiz-secondary-pill" id="quiz-secondary-trait">
                  <span>兼備輔原型：</span>
                  <strong>{secondary.title}</strong>
                </div>
              )}
            </div>
          </div>

          <p className="quiz-result-summary">{result.summary}</p>

          {/* 4-Dimension Strategy Bars */}
          <div className="quiz-dims-grid">
            {result.dimensions.map((d) => (
              <div key={d.label} className="quiz-dim-item">
                <div className="quiz-dim-row">
                  <span>{d.label}</span>
                  <span className="quiz-dim-val">{d.value}</span>
                </div>
                <div className="quiz-dim-track">
                  <div
                    className="quiz-dim-fill"
                    style={{ width: `${d.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Strengths & Blind Spot */}
          <div className="dialogue-compare-grid" style={{ marginTop: '24px' }}>
            <div className="dialogue-card dialogue-card-better">
              <div className="dialogue-label dialogue-label-better">
                <span>✦</span> 核心優勢
              </div>
              <p className="dialogue-quote">{result.strength}</p>
            </div>
            <div className="dialogue-card dialogue-card-avoid">
              <div className="dialogue-label dialogue-label-avoid">
                <span>◈</span> 性格盲點提醒（五材十過鏡鑑）
              </div>
              <p className="dialogue-quote">{result.blindSpot}</p>
            </div>
          </div>

          <div className="practice-box" style={{ marginBottom: '22px' }}>
            <span className="panel-dot" style={{ marginTop: '9px', flexShrink: 0 }} />
            <div>
              <strong>進階修煉建議：</strong>
              {result.advice}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              id="btn-copy-quiz-result"
              className="btn-primary"
              onClick={handleShareCopy}
            >
              {copyStatus === 'ok'
                ? '✓ 已複製結果文案，可直接貼上分享'
                : copyStatus === 'fail'
                  ? '未能自動複製，請手動截圖分享'
                  : '複製測驗結果分享'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleRestart}
            >
              再測一次
            </button>
          </div>
        </div>

        {/* Personalized 4-Chapter Reading List */}
        <div style={{ marginTop: '32px' }}>
          <div className="section-head">
            <div>
              <div className="section-kicker">CURATED READING LIST · 專屬推薦書單</div>
              <h2 className="section-title">最適合你此刻精讀的四篇策論</h2>
            </div>
          </div>
          <div className="related-grid quiz-related-grid">
            {recommended.map((ch) => (
              <a
                key={ch.id}
                href={`#/chapter/${ch.id}`}
                className="ornate-card ornate-corners related-btn"
                onClick={(e) => handleLink(e, `#/chapter/${ch.id}`)}
              >
                <div style={{ fontSize: '0.76rem', color: 'var(--celadon-mid)', marginBottom: '4px' }}>
                  {ch.book} · {ch.volume}
                </div>
                <div
                  className="font-serif"
                  style={{ fontSize: '1.12rem', fontWeight: 700, color: '#16221f', marginBottom: '8px' }}
                >
                  {ch.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  {ch.hook}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const progressPct = Math.round(((step + 1) / total) * 100);

  return (
    <section className="subpage-wrap fade-up" aria-labelledby="quiz-heading">
      <div className="article-topbar">
        <a href="#/" className="back-btn" onClick={(e) => handleLink(e, '#/')}>
          ← 返回首頁總覽
        </a>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          第 {step + 1} 題 ／ 共 {total} 題
        </span>
      </div>

      <ToolkitTabs activeTab="quiz" onNavigate={onNavigate} />

      <div className="ornate-frame ornate-corners quiz-card">
        <div className="eyebrow" style={{ marginBottom: '10px' }}>
          <span className="eyebrow-line" />
          <span>華夏策略人格自測 · 貫通《鬼谷子》《六韜》《孫子》《易經》《道德經》與《史記》</span>
        </div>

        <div className="quiz-progress-track" aria-hidden="true">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="quiz-scene-badge">{currentQ.scene}</div>
        <h1 id="quiz-heading" className="quiz-question-title">
          {currentQ.prompt}
        </h1>

        <div key={currentQ.id} className="quiz-options">
          {currentQ.options.map((opt, idx) => (
            <button
              key={`${currentQ.id}-${idx}`}
              type="button"
              id={`quiz-opt-${idx}`}
              className={`quiz-option-btn ${
                answers[step] === opt.archetype ? 'selected' : ''
              }`}
              onClick={(e) => handleSelect(opt.archetype, e.currentTarget)}
            >
              <span className="quiz-opt-index">
                {['甲', '乙', '丙', '丁'][idx]}
              </span>
              <span className="quiz-opt-text">{opt.label}</span>
            </button>
          ))}
        </div>

        {step > 0 && (
          <div style={{ marginTop: '18px' }}>
            <button
              type="button"
              className="back-btn"
              onClick={handlePrev}
            >
              ← 返回上一題
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
