import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HERITAGE_ERAS, HERITAGE_GALLERY } from '../data/heritage';
import { assetUrl } from '../utils/assetUrl';

const PANORAMIC_QIANLI = {
  id: 'qianli-panorama',
  dynastyTag: '北宋 · 政和',
  title: '北宋・王希孟《千里江山圖》全景長卷',
  era: '北宋政和三年 · 1113 年',
  place: '北京故宮博物院藏 · 公共領域',
  image: 'images/hero-qianli.jpg',
  fullDesc:
    '王希孟年僅十八歲於北宋翰林圖畫院繪就《千里江山圖》，全卷長逾十一米，以石青、石綠礦物顏料層層設色。遠觀山河綿延如宏大棋局，近觀村舍舟橋細入毫釐——讀《鬼谷子》與《六韜》正須如此：先立全局視野，再於細微處洞見人心轉折。',
  linkedChapterId: 'chuaimo',
  linkedLabel: '對應策論：《鬼谷子・揣摩第七》',
};

export function HeritageGallery({ onNavigate }) {
  const [selected, setSelected] = useState(null);
  const [eraFilter, setEraFilter] = useState('all');

  const visibleItems =
    eraFilter === 'all'
      ? HERITAGE_GALLERY
      : HERITAGE_GALLERY.filter((item) => item.dynastyId === eraFilter);

  // Close modal automatically on Escape or any hash navigation
  useEffect(() => {
    if (!selected) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    const handleHash = () => {
      setSelected(null);
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('hashchange', handleHash);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('hashchange', handleHash);
    };
  }, [selected]);

  const handleLinkedChapter = (e, chapterId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setSelected(null);
    onNavigate(`#/chapter/${chapterId}`);
  };

  const modalNode =
    selected && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-heritage-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-img-stage">
                <img src={assetUrl(selected.image)} alt={selected.title} />
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="關閉預覽"
                >
                  ×
                </button>
              </div>
              <div className="modal-content">
                <div className="heritage-modal-meta">
                  {selected.dynastyTag && (
                    <span className="mini-tag">{selected.dynastyTag}</span>
                  )}
                  <span className="heritage-place">
                    {selected.era} · {selected.place}
                  </span>
                </div>
                <h3
                  id="modal-heritage-title"
                  className="font-serif"
                  style={{
                    fontSize: '1.32rem',
                    margin: '0 0 10px',
                    color: '#16221f',
                  }}
                >
                  {selected.title}
                </h3>
                <p
                  style={{
                    margin: '0 0 20px',
                    fontSize: '0.94rem',
                    lineHeight: 1.85,
                    color: '#34423d',
                  }}
                >
                  {selected.fullDesc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a
                    href={`#/chapter/${selected.linkedChapterId}`}
                    className="btn-primary"
                    onClick={(e) =>
                      handleLinkedChapter(e, selected.linkedChapterId)
                    }
                  >
                    {selected.linkedLabel} →
                  </a>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setSelected(null)}
                  >
                    返回畫廊
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section
      id="heritage-gallery"
      className="subpage-wrap fade-up"
      aria-labelledby="heritage-heading"
    >
      <div className="article-topbar">
        <a
          href="#/"
          className="back-btn"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate('#/');
          }}
        >
          ← 返回首頁總覽
        </a>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          共 {HERITAGE_GALLERY.length} 大傳世名畫與華夏古蹟典藏
        </span>
      </div>

      <div className="section-head" style={{ marginBottom: '18px' }}>
        <div>
          <div className="section-kicker">
            HERITAGE &amp; MUSEUM ARCHIVE · 古蹟與傳世畫卷展廳
          </div>
          <h1 id="heritage-heading" className="article-title" style={{ marginTop: '4px' }}>
            歷史現場與典籍淵源長廊
          </h1>
        </div>
        <span className="section-hint">
          依朝代脈絡瀏覽，點選名畫或古蹟可放大細賞並直達對應策論
        </span>
      </div>

      {/* Clickable Ornate Panoramic Scroll Frieze */}
      <button
        type="button"
        id="heritage-panoramic-btn"
        className="ornate-frame ornate-corners panoramic-btn"
        onClick={() => setSelected(PANORAMIC_QIANLI)}
        aria-label="放大細賞北宋王希孟千里江山圖長卷"
      >
        <img
          src={assetUrl('images/hero-qianli.jpg')}
          alt="北宋王希孟《千里江山圖》全景長卷橫幅"
          className="panoramic-img"
        />
        <div className="panoramic-overlay">
          <div style={{ textAlign: 'left' }}>
            <div
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.24em',
                color: '#e6c893',
              }}
            >
              PANORAMIC SCROLL · 傳世青綠長卷（點擊細賞）
            </div>
            <div
              className="font-serif"
              style={{
                fontSize: '1.2rem',
                letterSpacing: '0.14em',
                marginTop: '4px',
              }}
            >
              覽千里山河之勢，悟古今進退之道
            </div>
          </div>
          <span
            className="seal-outline"
            style={{
              borderColor: '#e6c893',
              color: '#f7f4ed',
              padding: '5px 8px',
              fontSize: '0.76rem',
            }}
          >
            典藏
          </span>
        </div>
      </button>

      {/* Dynasty Timeline Filter Strip */}
      <div className="heritage-era-bar" role="tablist" aria-label="按朝代篩選古蹟畫卷">
        <span className="heritage-era-label">朝代脈絡：</span>
        <div className="pill-wrap">
          {HERITAGE_ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              id={`heritage-era-${era.id}`}
              role="tab"
              aria-selected={eraFilter === era.id}
              className={`pill-btn ${eraFilter === era.id ? 'active' : ''}`}
              onClick={() => setEraFilter(era.id)}
            >
              {era.label}
            </button>
          ))}
        </div>
      </div>

      <div className="heritage-grid">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            id={`heritage-card-${item.id}`}
            className="ornate-card heritage-card"
            role="button"
            tabIndex={0}
            onClick={() => setSelected(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(item);
              }
            }}
          >
            <div className="heritage-img-wrap">
              <img
                src={assetUrl(item.image)}
                alt={item.title}
                className="heritage-img"
                loading="lazy"
                decoding="async"
              />
              <span className="heritage-era-pill">{item.dynastyTag}</span>
            </div>
            <div className="heritage-body">
              <div className="heritage-place">{item.era} · {item.place}</div>
              <h3 className="heritage-title">{item.title}</h3>
              <p className="heritage-desc">{item.shortDesc}</p>
            </div>
          </article>
        ))}
      </div>

      {modalNode}
    </section>
  );
}
