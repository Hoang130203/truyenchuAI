import { useState } from 'react';
import { Ic } from './Icons';
import { useNavigate } from 'react-router-dom';
import type { Story } from '../data/mockData';

// ─── STORY COVER ───
interface StoryCoverProps {
  story: Story;
  width?: number;
  height?: number;
  radius?: number;
  fontSize?: number;
}
export function StoryCover({ story, width = 120, height = 170, radius = 10, fontSize }: StoryCoverProps) {
  const uid = `cg${story.id}`;
  const fs = fontSize || Math.round(height * 0.38);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{ borderRadius: radius, flexShrink: 0, display: 'block' }}>
      <defs>
        <linearGradient id={uid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={story.color1} />
          <stop offset="100%" stopColor={story.color2} />
        </linearGradient>
        <clipPath id={`cp${story.id}`}>
          <rect width={width} height={height} rx={radius} />
        </clipPath>
      </defs>
      <g clipPath={`url(#cp${story.id})`}>
        <rect width={width} height={height} fill={`url(#${uid})`} />
        {/* Subtle diagonal pattern */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 20 - 40} y1="0" x2={i * 20} y2={height}
            stroke="white" strokeWidth="1" opacity="0.06" />
        ))}
        {/* Genre badge */}
        <rect x="8" y="8" width={Math.min(story.genre.length * 6.5 + 12, width - 16)} height="20" rx="5" fill="white" opacity="0.18" />
        <text x="14" y="21" fontSize="9" fill="white" fontFamily="DM Sans,sans-serif" fontWeight="700" letterSpacing="0.04em">
          {story.genre.toUpperCase().slice(0, 12)}
        </text>
        {/* Title at bottom */}
        <rect x="0" y={height * 0.62} width={width} height={height * 0.38} fill={story.color2} opacity="0.7" />
        <text x={width / 2} y={height * 0.78} textAnchor="middle" fontSize={Math.min(fs * 0.36, 13)}
          fill="white" fontFamily="DM Sans,sans-serif" fontWeight="600" opacity="0.95">
          {story.title.length > 14 ? story.title.slice(0, 13) + '…' : story.title}
        </text>
        <text x={width / 2} y={height * 0.91} textAnchor="middle" fontSize={Math.min(fs * 0.27, 10)}
          fill="white" fontFamily="DM Sans,sans-serif" opacity="0.65">
          {story.author}
        </text>
      </g>
    </svg>
  );
}

// ─── RATING STARS ───
export function RatingStars({ rating, size = 13 }: { rating: number, size?: number }) {
  const full = Math.floor(rating);
  const partial = rating - full;
  const uid = `star_${rating}_${size}`.replace('.', '_');
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      <svg width={(size + 2) * 5} height={size} viewBox={`0 0 ${(size + 2) * 5} ${size}`} style={{ flexShrink: 0 }}>
        <defs>
          <linearGradient id={uid}>
            <stop offset={`${partial * 100}%`} stopColor="var(--accent)" />
            <stop offset={`${partial * 100}%`} stopColor="var(--border)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }).map((_, i) => {
          const x = i * (size + 2);
          const color = i < full ? 'var(--accent)' : i === full ? `url(#${uid})` : 'var(--border)';
          return (
            <polygon key={i}
              points={`${x + size / 2},0 ${x + size * 0.62},${size * 0.34} ${x + size},${size * 0.38} ${x + size * 0.73},${size * 0.62} ${x + size * 0.81},${size} ${x + size / 2},${size * 0.77} ${x + size * 0.19},${size} ${x + size * 0.27},${size * 0.62} ${x},${size * 0.38} ${x + size * 0.38},${size * 0.34}`}
              fill={color}
            />
          );
        })}
      </svg>
      <span style={{ fontSize: size, fontWeight: 600, color: 'var(--accent)', lineHeight: 1 }}>{rating.toFixed(1)}</span>
    </span>
  );
}

// ─── BADGE ───
export function Badge({ type }: { type: 'hot' | 'new' | 'completed' | 'ongoing' | string }) {
  const map: Record<string, { label: string, bg: string, color: string }> = {
    hot: { label: 'HOT', bg: '#ef4444', color: 'white' },
    new: { label: 'MỚI', bg: '#3b82f6', color: 'white' },
    completed: { label: 'FULL', bg: 'var(--accent)', color: 'white' },
    ongoing: { label: 'ĐANG RA', bg: '#10b981', color: 'white' },
  };
  const b = map[type] || map.new;
  return (
    <span style={{
      display: 'inline-block', padding: '2px 6px', borderRadius: 4,
      background: b.bg, color: b.color, fontSize: 9, fontWeight: 800,
      letterSpacing: '0.08em', lineHeight: '16px'
    }}>{b.label}</span>
  );
}

// ─── GENRE CHIP ───
interface GenreChipProps {
  genre: string;
  active?: boolean;
  onClick?: () => void;
  small?: boolean;
}
export function GenreChip({ genre, active, onClick, small }: GenreChipProps) {
  return (
    <button onClick={onClick} style={{
      padding: small ? '5px 12px' : '7px 16px',
      borderRadius: 99, border: active ? '1.5px solid var(--accent)' : '1.5px solid var(--border)',
      background: active ? 'var(--accent)' : 'none',
      color: active ? 'white' : 'var(--text-muted)',
      fontSize: small ? 12 : 13, fontWeight: active ? 600 : 500,
      cursor: 'pointer', whiteSpace: 'nowrap',
      transition: 'all 0.18s', fontFamily: 'var(--ui-font)',
      flexShrink: 0,
    }}>{genre}</button>
  );
}

// ─── SECTION HEADER ───
interface SectionHeaderProps {
  title: string;
  icon?: React.ReactNode;
  onMore?: () => void;
  subtitle?: string;
}
export function SectionHeader({ title, icon, onMore, subtitle }: SectionHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {icon && <span style={{ color: 'var(--accent)' }}>{icon}</span>}
          <h2 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{title}</h2>
        </div>
        {subtitle && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{subtitle}</p>}
      </div>
      {onMore && (
        <button onClick={onMore} style={{
          fontSize: 13, color: 'var(--accent)', fontWeight: 600,
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: 'var(--ui-font)',
        }}>Xem thêm <Ic.ChevRight size={14} /></button>
      )}
    </div>
  );
}

// ─── STORY CARD (vertical) ───
interface StoryCardProps {
  story: Story;
  rank?: number;
  showProgress?: boolean;
}
export function StoryCard({ story, rank, showProgress }: StoryCardProps) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  return (
    <div
      className="story-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/story/${story.id}`)}
      style={{ transform: hovered ? 'translateY(-3px)' : 'none', transition: 'transform 0.2s, box-shadow 0.2s' }}
    >
      <div style={{ position: 'relative' }}>
        <StoryCover story={story} width={140} height={196} radius={8} />
        {rank && (
          <div style={{
            position: 'absolute', top: 6, left: 6, width: 28, height: 28, borderRadius: 6,
            background: rank <= 3 ? 'var(--accent)' : 'oklch(0 0 0 / 0.55)',
            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, backdropFilter: 'blur(4px)',
          }}>{String(rank).padStart(2, '0')}</div>
        )}
        {showProgress && story.progress > 0 && (
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: 'oklch(0 0 0 / 0.3)', borderRadius: '0 0 8px 8px' }}>
            <div style={{ height: '100%', width: `${story.progress}%`, background: 'var(--accent)', borderRadius: '0 0 8px 8px' }} />
          </div>
        )}
        <div style={{ position: 'absolute', top: 6, right: 6 }}>
          <Badge type={story.status === 'completed' ? 'completed' : story.readChapters?.length > 0 ? 'ongoing' : 'new'} />
        </div>
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{
          fontSize: 13.5, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3,
          marginBottom: 4, display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>{story.title}</div>
        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 6 }}>{story.author}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <RatingStars rating={story.rating} size={10} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 11, color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 3 }}>
            <Ic.Eye />{story.views}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-light)' }}>{story.totalChapters} ch</span>
        </div>
      </div>
    </div>
  );
}

// ─── COMPACT ROW CARD (for updated list) ───
interface CompactCardProps {
  story: Story;
  newChapter?: boolean;
}
export function CompactCard({ story, newChapter }: CompactCardProps) {
  const navigate = useNavigate();
  return (
    <div className="compact-card" onClick={() => navigate(`/story/${story.id}`)}>
      <StoryCover story={story} width={52} height={72} radius={6} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {story.title}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>{story.author} · {story.genre}</div>
        {newChapter && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>Chương {story.totalChapters} mới</span>
            <span style={{ fontSize: 11, color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 3 }}>
              <Ic.Clock size={14} />{story.updated}
            </span>
          </div>
        )}
        {story.readChapters?.length > 0 && (
          <div style={{ marginTop: 4, height: 3, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${story.progress}%`, height: '100%', background: 'var(--accent)', borderRadius: 99 }} />
          </div>
        )}
      </div>
      <Ic.ChevRight size={14} />
    </div>
  );
}

// ─── HORIZONTAL SCROLL STRIP ───
interface HStripProps {
  children: React.ReactNode;
  gap?: number;
  px?: number;
}
export function HStrip({ children, gap = 16, px = 24 }: HStripProps) {
  return (
    <div style={{
      overflowX: 'auto', scrollbarWidth: 'none', marginLeft: -px, marginRight: -px,
      WebkitOverflowScrolling: 'touch'
    }} className="hstrip">
      <div style={{ display: 'flex', gap, paddingLeft: px, paddingRight: px, width: 'max-content' }}>
        {children}
      </div>
    </div>
  );
}

// ─── TOAST ───
export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      background: 'var(--text)', color: 'var(--bg)', padding: '10px 20px',
      borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 9999,
      boxShadow: '0 8px 32px oklch(0 0 0 / 0.25)', whiteSpace: 'nowrap',
      animation: 'fadeUp 0.2s ease', pointerEvents: 'none',
    }}>{message}</div>
  );
}
