export function Navbar({
  page,
  bookFilter,
  activeSection,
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

        <nav className="nav-links" aria-label="主導覽列">
          <a
            href="#/"
            id="nav-all"
            className={`nav-btn ${
              page === 'home' && bookFilter === 'all' && activeSection !== 'heritage'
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
