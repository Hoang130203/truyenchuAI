import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Ic } from './Icons';
import { StoryCover, Badge, RatingStars } from './Common';
import { STORIES, STORY_COMMENTS } from '../data/mockData';

export function LibraryScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialTab = searchParams.get('tab') || 'reading';
  
  const [tab, setTab] = useState(initialTab);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t) setTab(t);
  }, [location.search]);
  const stories = STORIES || [];

  const reading = stories.filter(s => s.readChapters && s.readChapters.length > 0 && s.status === 'ongoing');
  const completed = stories.filter(s => s.status === 'completed' && s.readChapters && s.readChapters.length > 0);
  const wantToRead = stories.filter(s => !s.readChapters || s.readChapters.length === 0).slice(0, 4);
  const bookmarks = STORY_COMMENTS ? STORY_COMMENTS.slice(0, 3) : [];

  const tabs = [
    { id: 'reading', label: 'Đang đọc', count: reading.length },
    { id: 'completed', label: 'Hoàn thành', count: completed.length },
    { id: 'wishlist', label: 'Muốn đọc', count: wantToRead.length },
    { id: 'bookmarks', label: 'Đánh dấu', count: bookmarks.length },
  ];

  return (
    <div className="screen library-screen">

      {/* ── USER HEADER ── */}
      <div className="library-user-header">
        <div className="lib-user-inner">
          <div className="lib-avatar">N</div>
          <div className="lib-user-info">
            <div className="lib-user-name">Nguyễn Văn A</div>
            <div className="lib-user-sub">Độc giả từ tháng 1, 2024 · Level 12</div>
          </div>
          <div className="lib-user-stats">
            <div className="lib-stat"><div className="lib-stat-num">{reading.length + completed.length}</div><div className="lib-stat-label">Đã đọc</div></div>
            <div className="lib-stat-sep" />
            <div className="lib-stat"><div className="lib-stat-num">248</div><div className="lib-stat-label">Giờ đọc</div></div>
            <div className="lib-stat-sep" />
            <div className="lib-stat"><div className="lib-stat-num">1,240</div><div className="lib-stat-label">Điểm</div></div>
          </div>
        </div>
        {/* Reading streak */}
        <div className="streak-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 18 }}>🔥</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>7 ngày liên tiếp</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Streak hiện tại · K kỷ lục: 24 ngày</div>
            </div>
          </div>
          <div className="streak-days">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d, i) => (
              <div key={d} className={`streak-day ${i < 6 ? 'done' : 'today'}`}>
                <div className="streak-dot" />
                <div className="streak-day-label">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="lib-tabs-bar">
        {tabs.map(t => (
          <button key={t.id} className={`lib-tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => navigate(`/library?tab=${t.id}`, { replace: true })}>
            {t.label}
            {t.count > 0 && <span className="lib-tab-count">{t.count}</span>}
          </button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div className="lib-content">

        {/* Đang đọc */}
        {tab === 'reading' && (
          <div>
            {reading.length === 0 ? (
              <EmptyShelf icon="📖" msg="Chưa có truyện đang đọc" sub="Bắt đầu đọc một tác phẩm để theo dõi tiến trình" />
            ) : reading.map(s => (
              <div key={s.id} className="lib-card">
                <StoryCover story={s} width={72} height={100} radius={8} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                    <div>
                      <div className="lib-card-title">{s.title}</div>
                      <div className="lib-card-author">{s.author} · {s.genre}</div>
                    </div>
                    <Badge type="ongoing" />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
                    Đang đọc chương {s.lastRead} / {s.totalChapters}
                  </div>
                  <div className="lib-progress-track">
                    <div className="lib-progress-fill" style={{ width: `${s.progress}%` }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.progress}% hoàn thành</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Cập nhật {s.updated}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button className="btn-primary" style={{ fontSize: 12, padding: '7px 16px' }}
                      onClick={() => navigate(`/reader/${s.id}/${s.lastRead}`)}>
                      ▶ Đọc tiếp
                    </button>
                    <button className="btn-ghost" style={{ fontSize: 12, padding: '7px 14px' }}
                      onClick={() => navigate(`/story/${s.id}`)}>
                      Chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hoàn thành */}
        {tab === 'completed' && (
          <div>
            {completed.length === 0 ? (
              <EmptyShelf icon="🏆" msg="Chưa hoàn thành truyện nào" sub="Những tác phẩm bạn đọc xong sẽ xuất hiện ở đây" />
            ) : (
              <div className="lib-grid">
                {completed.map(s => (
                  <div key={s.id} className="lib-grid-card" onClick={() => navigate(`/story/${s.id}`)}>
                    <StoryCover story={s} width={100} height={140} radius={8} />
                    <div style={{ padding: '8px 2px 0' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3, marginBottom: 3 }}>
                        {s.title.length > 14 ? s.title.slice(0, 13) + '…' : s.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{s.author}</div>
                      <Badge type="completed" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Muốn đọc */}
        {tab === 'wishlist' && (
          <div>
            {wantToRead.length === 0 ? (
              <EmptyShelf icon="⭐" msg="Danh sách muốn đọc trống" sub="Thêm truyện vào danh sách để không bỏ lỡ" />
            ) : wantToRead.map(s => (
              <div key={s.id} className="lib-card">
                <StoryCover story={s} width={72} height={100} radius={8} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="lib-card-title">{s.title}</div>
                  <div className="lib-card-author">{s.author} · {s.genre}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                    <RatingStars rating={s.rating} size={11} />
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.totalChapters} chương</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    <button className="btn-primary" style={{ fontSize: 12, padding: '7px 16px' }}
                      onClick={() => navigate(`/reader/${s.id}/1`)}>
                      Đọc ngay
                    </button>
                    <button className="btn-ghost" style={{ fontSize: 12, padding: '7px 14px', color: '#ef4444', borderColor: '#ef4444' }}>
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button className="add-wishlist-btn" onClick={() => navigate('/search')}>
              <Ic.Plus size={18} /> Thêm truyện
            </button>
          </div>
        )}

        {/* Đánh dấu */}
        {tab === 'bookmarks' && (
          <div>
            <div style={{ marginBottom: 16, fontSize: 13, color: 'var(--text-muted)' }}>
              Những đoạn văn bạn đã lưu lại
            </div>
            {bookmarks.map((bm, i) => (
              <div key={bm.id} className="bm-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Vùng Đất Không Tên · Chương {i + 2}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-light)' }}>· {bm.time}</span>
                </div>
                <blockquote className="bm-quote">"{bm.text}"</blockquote>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button className="btn-ghost" style={{ fontSize: 12, padding: '6px 12px' }}
                    onClick={() => navigate(`/reader/1/${i + 2}`)}>
                    Đến đoạn này
                  </button>
                  <button className="btn-ghost" style={{ fontSize: 12, padding: '6px 10px', color: '#ef4444', borderColor: '#ef4444' }}>
                    Xóa
                  </button>
                </div>
              </div>
            ))}
            {bookmarks.length === 0 && <EmptyShelf icon="🔖" msg="Chưa có đánh dấu nào" sub="Bôi đen văn bản khi đọc để lưu đánh dấu" />}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyShelf({ icon, msg, sub }: { icon: string, msg: string, sub: string }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px 40px', color: 'var(--text-muted)' }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{msg}</div>
      <div style={{ fontSize: 13 }}>{sub}</div>
    </div>
  );
}
