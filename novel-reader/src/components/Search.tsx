import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Ic } from './Icons';
import { GenreChip, SectionHeader, StoryCard } from './Common';
import { STORIES, GENRES } from '../data/mockData';

export function SearchScreen() {

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [activeGenre, setActiveGenre] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('views');
  const [status, setStatus] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const stories = STORIES || [];
  const genres = GENRES || [];

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  useEffect(() => { if (inputRef.current) inputRef.current.focus(); }, []);

  const recent = ['kiếm hiệp', 'ngôn tình', 'Vùng Đất Không Tên', 'trinh thám', 'tiên hiệp'];

  const filtered = stories.filter(s => {
    const q = query.toLowerCase();
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.author.toLowerCase().includes(q) || s.tags.some(t => t.toLowerCase().includes(q));
    const matchG = activeGenre === 'Tất cả' || s.genre === activeGenre;
    const matchS = status === 'all' || s.status === status;
    return matchQ && matchG && matchS;
  }).sort((a, b) => {
    if (sortBy === 'views') return parseFloat(b.views) - parseFloat(a.views);
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'chapters') return b.totalChapters - a.totalChapters;
    return 0;
  });

  const hasQuery = query.length > 0;

  return (
    <div className="screen search-screen">

      {/* ── SEARCH HERO ── */}
      <div className="search-hero">
        <h1 className="search-hero-title">Khám phá truyện</h1>
        <p className="search-hero-sub">Tìm kiếm trong hơn 10,000 tác phẩm</p>
        <div className="search-bar-wrap">
          <Ic.Search size={20} />
          <input
            ref={inputRef}
            className="search-bar-input"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Tên truyện, tác giả, thể loại..."
          />
          {query && (
            <button className="icon-btn" onClick={() => setQuery('')} style={{ flexShrink: 0 }}>
              <Ic.Close size={16} />
            </button>
          )}
        </div>

        {/* Recent searches */}
        {!hasQuery && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Tìm kiếm gần đây</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {recent.map(r => (
                <button key={r} onClick={() => setQuery(r)} style={{
                  padding: '6px 14px', borderRadius: 99, background: 'rgba(255,255,255,0.15)',
                  color: 'white', fontSize: 13, cursor: 'pointer', border: '1px solid rgba(255,255,255,0.25)',
                  backdropFilter: 'blur(8px)', fontFamily: 'var(--ui-font)',
                  transition: 'background 0.15s',
                }}>{r}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="search-body">

        {/* ── FILTERS BAR ── */}
        <div className="search-filters-bar">
          <div style={{ flex: 1, overflowX: 'auto', scrollbarWidth: 'none' }}>
            <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
              {genres.map(g => (
                <GenreChip key={g} genre={g} active={activeGenre === g} onClick={() => setActiveGenre(g)} small />
              ))}
            </div>
          </div>
          <button className={`filter-toggle-btn ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(f => !f)}>
            <Ic.Filter size={14} />
            Lọc
          </button>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="search-filters-expanded">
            <div className="filter-group">
              <div className="filter-label">Sắp xếp theo</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[['views', 'Lượt đọc'], ['rating', 'Đánh giá'], ['chapters', 'Số chương']].map(([k, l]) => (
                  <button key={k} className={`sort-btn ${sortBy === k ? 'active' : ''}`} onClick={() => setSortBy(k)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <div className="filter-label">Tình trạng</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[['all', 'Tất cả'], ['ongoing', 'Đang ra'], ['completed', 'Hoàn thành']].map(([k, l]) => (
                  <button key={k} className={`sort-btn ${status === k ? 'active' : ''}`} onClick={() => setStatus(k)}>{l}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── RESULTS ── */}
        {hasQuery && (
          <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {filtered.length} kết quả cho "<strong style={{ color: 'var(--text)' }}>{query}</strong>"
            </span>
          </div>
        )}

        {!hasQuery && activeGenre === 'Tất cả' && (
          <>
            {/* Genre cards when no query */}
            <div style={{ marginBottom: 32 }}>
              <SectionHeader title="Thể loại phổ biến" />
              <div className="genre-card-grid">
                {[
                  { name: 'Kiếm Hiệp', c1: '#c4780a', c2: '#7c2d12', count: '1,240' },
                  { name: 'Tiên Hiệp', c1: '#3b82f6', c2: '#1e1b4b', count: '2,381' },
                  { name: 'Ngôn Tình', c1: '#ec4899', c2: '#9d174d', count: '3,102' },
                  { name: 'Huyền Huyễn', c1: '#7c3aed', c2: '#2e1065', count: '4,560' },
                  { name: 'Trinh Thám', c1: '#374151', c2: '#111827', count: '892' },
                  { name: 'Kinh Dị', c1: '#6b21a8', c2: '#1a0533', count: '678' },
                  { name: 'Cung Đấu', c1: '#dc2626', c2: '#7f1d1d', count: '1,103' },
                  { name: 'Sci-Fi', c1: '#0891b2', c2: '#164e63', count: '456' },
                ].map(g => (
                  <button key={g.name} className="genre-card" style={{
                    background: `linear-gradient(135deg, ${g.c1}, ${g.c2})`,
                  }} onClick={() => setActiveGenre(g.name)}>
                    <div className="genre-card-name">{g.name}</div>
                    <div className="genre-card-count">{g.count} truyện</div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {filtered.length === 0 && hasQuery && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Không tìm thấy kết quả</div>
            <div style={{ fontSize: 13 }}>Thử tìm với từ khóa khác hoặc thay đổi bộ lọc</div>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="trending-grid">
            {filtered.map(s => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        )}

        {!hasQuery && activeGenre !== 'Tất cả' && (
          <div className="trending-grid">
            {filtered.map(s => <StoryCard key={s.id} story={s} />)}
          </div>
        )}
      </div>
    </div>
  );
}
