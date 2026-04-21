import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Ic } from './Icons';


interface AppNavProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}

export function AppNav({ theme, setTheme }: AppNavProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') { setSearchOpen(false); setUserOpen(false); } };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const doSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const pathname = location.pathname;

  const navLinks = [
    { id: '/', label: 'Trang chủ' },
    { id: '/search', label: 'Khám phá' },
    { id: '/library', label: 'Tủ sách' },
  ];

  const themeOrder = ['light', 'sepia', 'dark', 'amoled'];
  const nextTheme = () => setTheme(t => themeOrder[(themeOrder.indexOf(t) + 1) % themeOrder.length]);
  const isDark = theme === 'dark' || theme === 'amoled';

  return (
    <>
      <nav className={`app-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          <button className="nav-logo" onClick={() => navigate('/')}>
            <span className="nav-logo-icon">N</span>
            <span className="nav-logo-text">NoveLit</span>
          </button>

          {/* Center links */}
          <div className="nav-links">
            {navLinks.map(l => (
              <button key={l.id}
                className={`nav-link ${(pathname === l.id || (l.id !== '/' && pathname.startsWith(l.id))) ? 'active' : ''}`}
                onClick={() => navigate(l.id)}>
                {l.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="nav-actions">
            {/* Search */}
            {!searchOpen ? (
              <button className="icon-btn nav-icon-btn" title="Tìm kiếm" onClick={() => setSearchOpen(true)}>
                <Ic.Search size={18}/>
              </button>
            ) : (
              <form className="nav-search-form" onSubmit={doSearch}>
                <Ic.Search size={15} />
                <input ref={inputRef} value={searchVal} onChange={e => setSearchVal(e.target.value)}
                  placeholder="Tìm truyện, tác giả..." className="nav-search-input" />
                <button type="button" className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => setSearchOpen(false)}>
                  <Ic.Close size={14} />
                </button>
              </form>
            )}

            {/* Theme toggle */}
            {!searchOpen && (
              <button className="icon-btn nav-icon-btn" title="Đổi giao diện" onClick={nextTheme}>
                {isDark ? <Ic.Sun size={18}/> : <Ic.Moon size={18}/>}
              </button>
            )}

            {/* Notifications */}
            {!searchOpen && (
              <button className="icon-btn nav-icon-btn" title="Thông báo" style={{ position: 'relative' }} onClick={() => showToast('Bạn chưa có thông báo mới nào')}>
                <Ic.Bell size={18}/>
                <span style={{
                  position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: '50%',
                  background: 'var(--accent)', border: '2px solid var(--bg)',
                }} />
              </button>
            )}

            {/* User */}
            {!searchOpen && (
              <div style={{ position: 'relative' }}>
                <button className="nav-avatar" onClick={() => setUserOpen(o => !o)}>
                  <span>N</span>
                </button>
                {userOpen && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-header">
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16 }}>N</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Nguyễn Văn A</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Level 12 · 1,240 điểm</div>
                      </div>
                    </div>
                    <div className="user-dropdown-sep" />
                    {[
                      { label: 'Tủ sách', icon: <Ic.Library size={15} />, action: () => { navigate('/library?tab=reading'); setUserOpen(false); } },
                      { label: 'Lịch sử đọc', icon: <Ic.Clock size={15} />, action: () => { navigate('/library?tab=reading'); setUserOpen(false); } },
                      { label: 'Đánh dấu', icon: <Ic.Bookmark size={15} />, action: () => { navigate('/library?tab=bookmarks'); setUserOpen(false); } },
                      { label: 'Cài đặt', icon: <Ic.Settings size={15} />, action: () => { showToast('Cài đặt đang được phát triển'); setUserOpen(false); } },
                    ].map(item => (
                      <button key={item.label} className="user-dropdown-item" onClick={item.action}>
                        <span style={{ color: 'var(--text-muted)' }}>{item.icon}</span>
                        <span>{item.label}</span>
                      </button>
                    ))}
                    <div className="user-dropdown-sep" />
                    <button className="user-dropdown-item" style={{ color: '#ef4444' }} onClick={() => { showToast('Đã đăng xuất thành công'); setUserOpen(false); }}>
                      <span>↗</span><span>Đăng xuất</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
      {userOpen && <div style={{ position: 'fixed', inset: 0, zIndex: 79 }} onClick={() => setUserOpen(false)} />}
      {toast && (
        <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', background: 'var(--text)', color: 'var(--bg)', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 9999, animation: 'fadeUp 0.2s ease', whiteSpace: 'nowrap', boxShadow: '0 8px 32px oklch(0 0 0/0.2)', pointerEvents: 'none' }}>{toast}</div>
      )}
    </>
  );
}
