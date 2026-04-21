// components/nav.jsx
const { useState: navState, useEffect: navEffect, useRef: navRef } = React;

function AppNav({ route, navigate, theme, setTheme }) {
  const [searchOpen, setSearchOpen] = navState(false);
  const [searchVal, setSearchVal] = navState('');
  const [scrolled, setScrolled] = navState(false);
  const [userOpen, setUserOpen] = navState(false);
  const inputRef = navRef(null);

  navEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  navEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  navEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') { setSearchOpen(false); setUserOpen(false); } };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const doSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate({ screen:'search', query: searchVal.trim() });
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const screen = route.screen || 'home';
  const isReader = screen === 'reader';

  const navLinks = [
    { id:'home', label:'Trang chủ' },
    { id:'search', label:'Thể loại' },
    { id:'library', label:'Tủ sách' },
  ];

  const themeOrder = ['light','sepia','dark','amoled'];
  const nextTheme = () => setTheme(t => themeOrder[(themeOrder.indexOf(t)+1)%themeOrder.length]);
  const isDark = theme === 'dark' || theme === 'amoled';

  return (
    <>
      <nav className={`app-nav ${scrolled ? 'scrolled' : ''} ${isReader ? 'reader-nav' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          <button className="nav-logo" onClick={() => navigate({ screen:'home' })}>
            <span className="nav-logo-icon">N</span>
            <span className="nav-logo-text">NoveLit</span>
          </button>

          {/* Center links */}
          {!isReader && (
            <div className="nav-links">
              {navLinks.map(l => (
                <button key={l.id}
                  className={`nav-link ${screen === l.id ? 'active' : ''}`}
                  onClick={() => navigate({ screen: l.id })}>
                  {l.label}
                </button>
              ))}
            </div>
          )}

          {/* If reader: show back + story title */}
          {isReader && (
            <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
              <button className="icon-btn" onClick={() => navigate({ screen:'story', storyId: route.storyId })}>
                <Ic.ChevLeft/>
              </button>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>
                  {window.STORIES?.find(s=>s.id===route.storyId)?.title}
                </div>
                <div style={{ fontSize:11, color:'var(--text-muted)' }}>
                  Chương {route.chapterId}
                </div>
              </div>
            </div>
          )}

          {/* Right actions */}
          <div className="nav-actions">
            {/* Search */}
            {!searchOpen ? (
              <button className="icon-btn nav-icon-btn" title="Tìm kiếm" onClick={() => setSearchOpen(true)}>
                <Ic.Search/>
              </button>
            ) : (
              <form className="nav-search-form" onSubmit={doSearch}>
                <Ic.Search size={15}/>
                <input ref={inputRef} value={searchVal} onChange={e=>setSearchVal(e.target.value)}
                  placeholder="Tìm truyện, tác giả..." className="nav-search-input"/>
                <button type="button" className="icon-btn" style={{ width:28, height:28 }} onClick={() => setSearchOpen(false)}>
                  <Ic.Close size={14}/>
                </button>
              </form>
            )}

            {/* Theme toggle */}
            {!searchOpen && (
              <button className="icon-btn nav-icon-btn" title="Đổi giao diện" onClick={nextTheme}>
                {isDark ? <Ic.Sun/> : <Ic.Moon/>}
              </button>
            )}

            {/* Notifications */}
            {!searchOpen && !isReader && (
              <button className="icon-btn nav-icon-btn" title="Thông báo" style={{ position:'relative' }}>
                <Ic.Bell/>
                <span style={{
                  position:'absolute', top:6, right:6, width:7, height:7, borderRadius:'50%',
                  background:'var(--accent)', border:'2px solid var(--bg)',
                }}/>
              </button>
            )}

            {/* User */}
            {!searchOpen && (
              <div style={{ position:'relative' }}>
                <button className="nav-avatar" onClick={() => setUserOpen(o=>!o)}>
                  <span>N</span>
                </button>
                {userOpen && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-header">
                      <div style={{ width:40, height:40, borderRadius:'50%', background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:700, fontSize:16 }}>N</div>
                      <div>
                        <div style={{ fontSize:14, fontWeight:600, color:'var(--text)' }}>Nguyễn Văn A</div>
                        <div style={{ fontSize:12, color:'var(--text-muted)' }}>Level 12 · 1,240 điểm</div>
                      </div>
                    </div>
                    <div className="user-dropdown-sep"/>
                    {[
                      { label:'Tủ sách', icon:<Ic.Library size={15}/>, action:() => { navigate({screen:'library'}); setUserOpen(false); } },
                      { label:'Lịch sử đọc', icon:<Ic.Clock size={15}/>, action:() => setUserOpen(false) },
                      { label:'Đánh dấu', icon:<Ic.Bookmark size={15}/>, action:() => setUserOpen(false) },
                      { label:'Cài đặt', icon:<Ic.Settings size={15}/>, action:() => setUserOpen(false) },
                    ].map(item => (
                      <button key={item.label} className="user-dropdown-item" onClick={item.action}>
                        <span style={{ color:'var(--text-muted)' }}>{item.icon}</span>
                        <span>{item.label}</span>
                      </button>
                    ))}
                    <div className="user-dropdown-sep"/>
                    <button className="user-dropdown-item" style={{ color:'#ef4444' }} onClick={() => setUserOpen(false)}>
                      <span>↗</span><span>Đăng xuất</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
      {userOpen && <div style={{ position:'fixed', inset:0, zIndex:89 }} onClick={() => setUserOpen(false)}/>}
    </>
  );
}

Object.assign(window, { AppNav });
