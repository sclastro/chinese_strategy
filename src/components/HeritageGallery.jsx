import { useState } from 'react';
import { HERITAGE_GALLERY } from '../data/heritage';
import { assetUrl } from '../utils/assetUrl';

export function HeritageGallery({ onOpenChapter }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="heritage-gallery" aria-labelledby="heritage-heading">
      <div className="gold-divider">
        <span className="gold-divider-diamond" />
      </div>

      <div className="section-head">
        <div>
          <div className="section-kicker">HERITAGE &amp; MUSEUM ARCHIVE · 古蹟與傳世畫卷</div>
          <h2 id="heritage-heading" className="section-title">
            歷史現場與典籍淵源長廊
          </h2>
        </div>
        <span className="section-hint">點選古蹟或傳世名畫，可放大細賞並閱讀對應策略</span>
      </div>

      {/* Ornate Panoramic Scroll Frieze */}
      <div
        className="ornate-frame ornate-corners"
        style={{ marginBottom: '22px', position: 'relative' }}
      >
        <img
          src={assetUrl('images/hero-qianli.jpg')}
          alt="北宋王希孟《千里江山圖》全景長卷橫幅"
          style={{ width: '100%', height: '165px', objectFit: 'cover', objectPosition: 'center' }}
          loading="lazy"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(25,59,53,0.78) 0%, rgba(25,59,53,0.22) 48%, rgba(25,59,53,0.68) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            color: '#f7f4ed',
          }}
        >
          <div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.24em', color: '#e6c893' }}>
              PANORAMIC SCROLL · 傳世青綠長卷
            </div>
            <div className="font-serif" style={{ fontSize: '1.2rem', letterSpacing: '0.14em', marginTop: '4px' }}>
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
      </div>

      <div className="heritage-grid">
        {HERITAGE_GALLERY.map((item) => (
          <article
            key={item.id}
            id={`heritage-card-${item.id}`}
            className="ornate-card heritage-card"
            onClick={() => setSelected(item)}
          >
            <div className="heritage-img-wrap">
              <img
                src={assetUrl(item.image)}
                alt={item.title}
                className="heritage-img"
                loading="lazy"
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

      {selected && (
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
                style={{ fontSize: '1.38rem', margin: '0 0 12px', color: '#16221f' }}
              >
                {selected.title}
              </h3>
              <p
                style={{
                  margin: '0 0 22px',
                  fontSize: '0.96rem',
                  lineHeight: 1.9,
                  color: '#34423d',
                }}
              >
                {selected.fullDesc}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    const target = selected.linkedChapterId;
                    setSelected(null);
                    onOpenChapter(target);
                  }}
                >
                  {selected.linkedLabel} →
                </button>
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
        </div>
      )}
    </section>
  );
}
