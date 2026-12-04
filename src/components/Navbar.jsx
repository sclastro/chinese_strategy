const FONT_SIZE_LABELS = {
  sm: '小',
  md: '標準',
  lg: '大',
  xl: '特大',
};

export function Navbar({
  page,
  bookFilter,
  activeSection,
  fontSize,
  onDecreaseFont,
  onResetFont,
  onIncreaseFont,
  onNavigate,
}) {
  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="header-top-row">
          <a
            href="#/"
            id="nav-brand-home"
            className="brand-btn"
            onClick={(e) => handleLink(e, '#/')}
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
          </a>

          {/* Font Size Adjuster Control */}
          <div
            className="font-size-control"
            role="group"
            aria-label="調整文字大小"
          >
            <button
              type="button"
              id="btn-font-decrease"
              className="font-step-btn"
              onClick={onDecreaseFont}
              disabled={fontSize === 'sm'}
              title="縮小文字"
              aria-label="縮小文字"
            >
              字−
            </button>
            <button
              type="button"
              id="btn-font-reset"
              className="font-size-badge"
              onClick={onResetFont}
              title="重設為標準文字大小"
              aria-label={`目前文字大小：${FONT_SIZE_LABELS[fontSize]}，點按重設`}
            >
              {FONT_SIZE_LABELS[fontSize]}
            </button>
            <button
              type="button"
              id="btn-font-increase"
              className="font-step-btn"
              onClick={onIncreaseFont}
              disabled={fontSize === 'xl'}
              title="放大文字"
              aria-label="放大文字"
            >
              字+
            </button>
          </div>
        </div>

        <nav className="nav-links" aria-label="主導覽列">
          <a
            href="#/"
            id="nav-all"
            className={`nav-btn ${
              page === 'home' &&
              bookFilter === 'all' &&
              activeSection !== 'heritage'
                ? 'active'
                : ''
            }`}
            onClick={(e) => handleLink(e, '#/')}
          >
            典籍書閣
          </a>
          <a
            href="#/book/guiguzi"
            id="nav-guiguzi"
            className={`nav-btn ${
              page === 'home' && bookFilter === 'guiguzi' ? 'active' : ''
            }`}
            onClick={(e) => handleLink(e, '#/book/guiguzi')}
          >
            鬼谷子
          </a>
          <a
            href="#/book/liutao"
            id="nav-liutao"
            className={`nav-btn ${
              page === 'home' && bookFilter === 'liutao' ? 'active' : ''
            }`}
            onClick={(e) => handleLink(e, '#/book/liutao')}
          >
            六韜
          </a>
          <a
            href="#/book/sunzi"
            id="nav-sunzi"
            className={`nav-btn ${
              page === 'home' && bookFilter === 'sunzi' ? 'active' : ''
            }`}
            onClick={(e) => handleLink(e, '#/book/sunzi')}
          >
            孫子兵法
          </a>
          <a
            href="#/heritage"
            id="nav-heritage"
            className={`nav-btn ${
              page === 'home' && activeSection === 'heritage' ? 'active' : ''
            }`}
            onClick={(e) => handleLink(e, '#/heritage')}
          >
            古蹟畫卷
          </a>
        </nav>
      </div>
    </header>
  );
}
