const FONT_SIZE_LABELS = {
  sm: '小',
  md: '標準',
  lg: '大',
  xl: '特大',
};

export function Navbar({
  page,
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
              (page === 'home' && activeSection !== 'heritage') ||
              page === 'article'
                ? 'active'
                : ''
            }`}
            onClick={(e) => handleLink(e, '#/')}
          >
            典籍書閣
          </a>
          <a
            href="#/36"
            id="nav-36"
            className={`nav-btn ${page === 'thirtysix' ? 'active' : ''}`}
            onClick={(e) => handleLink(e, '#/36')}
          >
            三十六計
          </a>
          <a
            href="#/quiz"
            id="nav-quiz"
            className={`nav-btn ${page === 'quiz' ? 'active' : ''}`}
            onClick={(e) => handleLink(e, '#/quiz')}
          >
            策略自測
          </a>
          <a
            href="#/glossary"
            id="nav-glossary"
            className={`nav-btn ${page === 'glossary' ? 'active' : ''}`}
            onClick={(e) => handleLink(e, '#/glossary')}
          >
            粵音詞典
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
