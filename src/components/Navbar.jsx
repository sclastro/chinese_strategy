export function Navbar({ page, bookFilter, onGoHome, onScrollToHeritage }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          id="nav-brand-home"
          className="brand-btn"
          onClick={() => onGoHome('all')}
        >
          <span className="seal-solid brand-seal">策</span>
          <span>
            <span className="brand-title" style={{ display: 'block' }}>
              華夏策略學
            </span>
            <span className="brand-sub" style={{ display: 'block' }}>
              古典謀略・當代實踐・粵音精讀
            </span>
          </span>
        </button>

        <nav className="nav-links" aria-label="主導覽列">
          <button
            type="button"
            id="nav-all"
            className={`nav-btn ${page === 'home' && bookFilter === 'all' ? 'active' : ''}`}
            onClick={() => onGoHome('all')}
          >
            典籍書閣
          </button>
          <button
            type="button"
            id="nav-guiguzi"
            className={`nav-btn ${page === 'home' && bookFilter === 'guiguzi' ? 'active' : ''}`}
            onClick={() => onGoHome('guiguzi')}
          >
            鬼谷子
          </button>
          <button
            type="button"
            id="nav-liutao"
            className={`nav-btn ${page === 'home' && bookFilter === 'liutao' ? 'active' : ''}`}
            onClick={() => onGoHome('liutao')}
          >
            六韜
          </button>
          <button
            type="button"
            id="nav-heritage"
            className="nav-btn"
            onClick={onScrollToHeritage}
          >
            古蹟畫卷
          </button>
        </nav>
      </div>
    </header>
  );
}
