import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HERITAGE_GALLERY } from '../data/heritage';
import { assetUrl } from '../utils/assetUrl';

const PANORAMIC_QIANLI = {
  id: 'qianli-panorama',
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
                <div className="heritage-place" style={{ marginBottom: '6px' }}>
                  {selected.era} · {selected.place}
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
      className="scroll-anchor"
      aria-labelledby="heritage-heading"
    >
      <div className="gold-divider">
        <span className="gold-divider-diamond" />
      </div>

      <div className="section-head">
        <div>
          <div className="section-kicker">
            HERITAGE &amp; MUSEUM ARCHIVE · 古蹟與傳世畫卷
          </div>
          <h2 id="heritage-heading" className="section-title">
            歷史現場與典籍淵源長廊
          </h2>
        </div>
        <span className="section-hint">
          點選古蹟或傳世名畫，可放大細賞並閱讀對應策略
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

      <div className="heritage-grid">
        {HERITAGE_GALLERY.map((item) => (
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
              />
              <span className="heritage-era-pill">{item.era}</span>
            </div>
            <div className="heritage-body">
              <div className="heritage-place">{item.place}</div>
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
