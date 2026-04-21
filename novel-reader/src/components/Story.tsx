import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Ic } from './Icons';
import { Badge, StoryCover, HStrip, RatingStars } from './Common';
import { STORIES, STORY_COMMENTS } from '../data/mockData';

export function StoryScreen() {
  const navigate = useNavigate();
  const { storyId: storyIdParam } = useParams();
  const storyId = Number(storyIdParam) || 1;
  const [tab, setTab] = useState('synopsis');
  const [inLib, setInLib] = useState(false);
  const [liked, setLiked] = useState(false);
  const [expandDesc, setExpandDesc] = useState(false);
  const story = STORIES.find(s => s.id === storyId) || STORIES[0];
  const comments = STORY_COMMENTS || [];

  useEffect(() => {
    setInLib(story.inLibrary || false);
    setTab('synopsis');
  }, [storyId, story]);

  if (!story) return null;

  const readChapters = story.readChapters || [];
  const chapters = story.chapters || [];

  return (
    <div className="screen story-screen">

      {/* ── HERO BAND ── */}
      <div className="story-hero-band" style={{ background: `linear-gradient(160deg, ${story.color1}22, ${story.color2}11)` }}>
        <div className="story-hero-inner">

          {/* Cover */}
          <div className="story-cover-col">
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <StoryCover story={story} width={180} height={256} radius={14} />
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 14,
                boxShadow: `0 20px 60px ${story.color1}55`,
              }} />
            </div>
          </div>

          {/* Info */}
          <div className="story-info-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Badge type={story.status === 'completed' ? 'completed' : 'ongoing'} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{story.genre}</span>
            </div>
            <h1 className="story-title">{story.title}</h1>
            <p className="story-author">{story.author}</p>

            <div className="story-stats-row">
              <div className="story-stat"><div className="story-stat-num">{story.views}</div><div className="story-stat-label">Lượt đọc</div></div>
              <div className="story-stat-sep" />
              <div className="story-stat"><div className="story-stat-num">{story.rating}</div><div className="story-stat-label">Đánh giá</div></div>
              <div className="story-stat-sep" />
              <div className="story-stat"><div className="story-stat-num">{story.totalChapters}</div><div className="story-stat-label">Chương</div></div>
              <div className="story-stat-sep" />
              <div className="story-stat"><div className="story-stat-num">{story.ratingCount.toLocaleString()}</div><div className="story-stat-label">Đánh giá</div></div>
            </div>

            <RatingStars rating={story.rating} size={15} />

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16, marginBottom: 20 }}>
              {story.tags.map(t => (
                <span key={t} className="tag-chip">#{t}</span>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ flex: 1, padding: '12px 0', fontSize: 13 }} onClick={() => navigate(`/reader/${story.id}/${story.lastRead}`)}>
                Đọc tiếp Ch.{story.lastRead}
              </button>
              <button className="btn-primary" style={{ flex: 1, padding: '12px 0', fontSize: 13 }} onClick={() => navigate(`/reader/${story.id}/1`)}>
                Đọc từ đầu
              </button>
              <button
                className={`btn-ghost ${inLib ? 'btn-active' : ''}`}
                onClick={() => { setInLib(l => !l); }}
                style={{ gap: 6, display: 'flex', alignItems: 'center' }}
              >
                <Ic.Bookmark filled={inLib} size={15} />
                {inLib ? 'Đã lưu' : 'Lưu vào tủ'}
              </button>
              <button className="btn-icon-only" onClick={() => setLiked(l => !l)} style={{ color: liked ? '#ef4444' : undefined }}>
                <Ic.Heart filled={liked} size={16} />
              </button>
              <button className="btn-icon-only"><Ic.Share size={16} /></button>
              <button className="btn-icon-only"><Ic.Download size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="story-tabs-bar">
        <div className="story-tabs-inner">
          {[['synopsis', 'Giới thiệu'], ['chapters', 'Danh sách chương'], ['comments', 'Bình luận']].map(([k, l]) => (
            <button key={k} className={`story-tab-btn ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>
      </div>

      {/* ── TAB CONTENT ── */}
      <div className="story-tab-content">

        {/* Synopsis */}
        {tab === 'synopsis' && (
          <div className="tab-panel">
            <div className={`story-desc ${expandDesc ? 'expanded' : ''}`}>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text)', textAlign: 'justify' }}>{story.desc}</p>
            </div>
            {!expandDesc && (
              <button className="expand-desc-btn" onClick={() => setExpandDesc(true)}>
                Xem thêm <Ic.ChevDown size={14} />
              </button>
            )}

            {/* Related tags */}
            <div className="synopsis-section">
              <h3 className="synopsis-section-title">Thể loại & Nhãn</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="genre-chip-lg" style={{ background: 'var(--accent)', color: 'white' }}>{story.genre}</span>
                {story.tags.map(t => (
                  <button key={t} className="genre-chip-lg" onClick={() => navigate(`/search?query=${t}`)}>#{t}</button>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="synopsis-section">
              <h3 className="synopsis-section-title">Thông tin</h3>
              <div className="info-grid">
                {[
                  ['Tình trạng', story.status === 'completed' ? 'Đã hoàn thành' : 'Đang tiến hành'],
                  ['Số chương', `${story.totalChapters} chương`],
                  ['Cập nhật', story.updated],
                  ['Lượt đọc', story.views],
                  ['Đánh giá', `${story.rating}/5 (${story.ratingCount.toLocaleString()} đánh giá)`],
                  ['Tác giả', story.author],
                ].map(([k, v]) => (
                  <div key={k} className="info-row">
                    <span className="info-key">{k}</span>
                    <span className="info-val">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendation */}
            <div className="synopsis-section">
              <h3 className="synopsis-section-title">Truyện tương tự</h3>
              <HStrip gap={14} px={0}>
                {STORIES.filter(s => s.id !== storyId && s.genre === story.genre).slice(0, 5).map(s => (
                  <div key={s.id} className="staff-card" onClick={() => navigate(`/story/${s.id}`)}>
                    <StoryCover story={s} width={110} height={155} radius={8} />
                    <div style={{ padding: '8px 2px 0' }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3 }}>
                        {s.title.length > 15 ? s.title.slice(0, 14) + '…' : s.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.author}</div>
                    </div>
                  </div>
                ))}
              </HStrip>
            </div>
          </div>
        )}

        {/* Chapters */}
        {tab === 'chapters' && (
          <div className="tab-panel">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {chapters.length} chương · {readChapters.length} đã đọc
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="sort-btn active">Mới nhất</button>
                <button className="sort-btn">Cũ nhất</button>
              </div>
            </div>
            <div className="chapter-list">
              {chapters.map(ch => (
                <div key={ch.id}
                  className={`chapter-row ${readChapters.includes(ch.id) ? 'read' : ''}`}
                  onClick={() => navigate(`/reader/${story.id}/${ch.id}`)}>
                  <div className="chapter-row-left">
                    <span className="chapter-row-num">Ch.{ch.id}</span>
                    <div>
                      <div className="chapter-row-title">{ch.title}</div>
                      <div className="chapter-row-meta">{ch.words.toLocaleString()} từ · {ch.date}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {readChapters.includes(ch.id) && (
                      <span style={{ color: 'var(--accent)' }}><Ic.Check size={14} /></span>
                    )}
                    <Ic.ChevRight size={14} />
                  </div>
                </div>
              ))}
              {chapters.length < story.totalChapters && (
                <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                  ... và {story.totalChapters - chapters.length} chương khác
                </div>
              )}
            </div>
          </div>
        )}

        {/* Comments */}
        {tab === 'comments' && (
          <div className="tab-panel">
            {/* Write comment */}
            <div className="comment-write">
              <div className="comment-avatar" style={{ background: 'var(--accent)' }}>N</div>
              <div style={{ flex: 1 }}>
                <textarea className="comment-input" placeholder="Chia sẻ cảm nhận của bạn về truyện..." />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                  <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>Gửi</button>
                </div>
              </div>
            </div>

            {/* Comments list */}
            <div className="comments-list">
              {comments.map(c => (
                <div key={c.id} className="comment-item">
                  <div className="comment-avatar" style={{ background: c.color }}>{c.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{c.user}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-light)' }}>{c.time}</span>
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)', marginBottom: 10 }}>{c.text}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <button className="comment-action-btn"><Ic.ThumbUp size={16}/>{c.likes}</button>
                      <button className="comment-action-btn"><Ic.Message size={16}/>{c.replies} trả lời</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
