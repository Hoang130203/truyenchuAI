import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ic } from './Icons';
import { Badge, StoryCover, SectionHeader, HStrip, StoryCard, CompactCard, GenreChip } from './Common';
import { STORIES, GENRES } from '../data/mockData';

export function HomeScreen() {
  const navigate = useNavigate();
  const [activeGenre, setActiveGenre] = useState("Tất cả");
  const stories = STORIES || [];
  const genres = GENRES || [];

  const featured = stories.find(s => s.featured) || stories[0];
  const inProgress = stories.filter(s => s.readChapters && s.readChapters.length > 0);
  const trending = stories.slice().sort((a, b) => parseFloat(b.views) - parseFloat(a.views)).slice(0, 8);
  const recentlyUpdated = [...stories].sort(() => Math.random() - 0.5).slice(0, 8);
  const staffPicks = stories.filter(s => s.rating >= 4.7).slice(0, 6);

  const filtered = activeGenre === 'Tất cả' ? stories : stories.filter(s => s.genre === activeGenre);

  return (
    <div className="screen home-screen">

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-backdrop" style={{
          background: `linear-gradient(135deg, ${featured.color1}cc, ${featured.color2}ee)`,
        }}>
          {/* Decorative pattern */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.05 }} preserveAspectRatio="none">
            {Array.from({ length: 20 }).map((_, i) => (
              <line key={i} x1={i * 60} y1="0" x2={i * 60 + 100} y2="500" stroke="white" strokeWidth="1" />
            ))}
          </svg>
        </div>
        <div className="hero-content">
          <div className="hero-left">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Badge type="hot" />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Truyện nổi bật tuần này</span>
            </div>
            <h1 className="hero-title">{featured.title}</h1>
            <p className="hero-author">{featured.author} · {featured.genre}</p>
            <p className="hero-desc">{featured.desc.slice(0, 160)}…</p>
            <div className="hero-stats">
              <span><Ic.Eye size={13} />{featured.views} lượt đọc</span>
              <span>⭐ {featured.rating}</span>
              <span><Ic.BookOpen size={13} />{featured.totalChapters} chương</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
              <button className="btn-primary hero-btn" onClick={() => navigate(`/reader/${featured.id}/${featured.lastRead || 1}`)}>
                {featured.lastRead ? '▶ Đọc tiếp' : '▶ Đọc ngay'}
              </button>
              <button className="btn-ghost hero-btn" onClick={() => navigate(`/story/${featured.id}`)}>
                Chi tiết
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-cover-wrap">
              <StoryCover story={featured} width={200} height={280} radius={16} />
              <div className="hero-cover-glow" style={{ background: featured.color1 }} />
            </div>
          </div>
        </div>
      </section>

      <div className="home-body">

        {/* ── CONTINUE READING ── */}
        {inProgress.length > 0 && (
          <section className="home-section">
            <SectionHeader title="Đọc tiếp" icon={<Ic.BookOpen size={18} />}
              subtitle={`${inProgress.length} truyện đang đọc`} />
            <HStrip gap={14} px={0}>
              {inProgress.map(s => (
                <div key={s.id} className="cr-card" onClick={() => navigate(`/reader/${s.id}/${s.lastRead || 1}`)}>
                  <StoryCover story={s} width={56} height={80} radius={8} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>Đang ở chương {s.lastRead}</div>
                    <div className="cr-progress-track">
                      <div className="cr-progress-fill" style={{ width: `${s.progress}%` }} />
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-light)', marginTop: 4 }}>{s.progress}% · {s.totalChapters - (s.lastRead || 0)} chương còn lại</div>
                  </div>
                </div>
              ))}
              <div className="cr-card cr-add-card" onClick={() => navigate('/library')}>
                <Ic.Plus size={22} />
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, textAlign: 'center' }}>Xem tủ sách</div>
              </div>
            </HStrip>
          </section>
        )}

        {/* ── GENRE FILTER ── */}
        <section className="home-section" style={{ paddingBottom: 0 }}>
          <HStrip gap={8} px={0}>
            {genres.map(g => (
              <GenreChip key={g} genre={g} active={activeGenre === g} onClick={() => setActiveGenre(g)} small />
            ))}
          </HStrip>
        </section>

        {/* ── TRENDING ── */}
        <section className="home-section">
          <SectionHeader title="Đang Hot" icon={<Ic.Trending size={18} />}
            onMore={() => navigate('/search')} subtitle="Top truyện được đọc nhiều nhất" />
          <div className="trending-grid">
            {(activeGenre === 'Tất cả' ? trending : filtered).slice(0, 8).map((s, i) => (
              <StoryCard key={s.id} story={s} rank={i + 1} />
            ))}
          </div>
        </section>

        {/* ── STAFF PICKS ── */}
        <section className="home-section staff-section">
          <SectionHeader title="Biên tập viên chọn" icon={<span style={{ fontSize: 16 }}>✦</span>}
            subtitle="Những tác phẩm chất lượng cao được đội ngũ biên tập đề xuất" />
          <HStrip gap={16} px={0}>
            {staffPicks.map(s => (
              <div key={s.id} className="staff-card" onClick={() => navigate(`/story/${s.id}`)}>
                <StoryCover story={s} width={120} height={168} radius={10} />
                <div style={{ padding: '10px 4px 0' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2, lineHeight: 1.3 }}>
                    {s.title.length > 16 ? s.title.slice(0, 15) + '…' : s.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{s.author}</div>
                  {/* RatingStars component handles its own layout */}
                  <span style={{display: 'inline-block'}}><span style={{display: 'flex'}}><span style={{fontSize: 10, color: 'var(--accent)'}}>⭐ {s.rating}</span></span></span>
                </div>
              </div>
            ))}
          </HStrip>
        </section>

        {/* ── RECENTLY UPDATED ── */}
        <section className="home-section">
          <SectionHeader title="Mới cập nhật" icon={<Ic.Clock size={18} />}
            onMore={() => navigate('/search')} />
          <div className="updated-list">
            {recentlyUpdated.map(s => (
              <CompactCard key={s.id} story={s} newChapter />
            ))}
          </div>
        </section>

        {/* ── STATS BANNER ── */}
        <section className="home-section">
          <div className="stats-banner">
            {[
              { num: '10,000+', label: 'Tác phẩm' },
              { num: '2M+', label: 'Độc giả' },
              { num: '500+', label: 'Tác giả' },
              { num: '99.9%', label: 'Uptime' },
            ].map(stat => (
              <div key={stat.num} className="stats-item">
                <div className="stats-num">{stat.num}</div>
                <div className="stats-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
