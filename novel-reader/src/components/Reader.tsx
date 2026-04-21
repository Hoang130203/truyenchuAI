import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Ic } from './Icons';
import { STORIES } from '../data/mockData';
import { getChapterContent, getTotalChapters } from '../data/novelLoader';

function Waveform({ playing, count = 12, small }: { playing: boolean, count?: number, small?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: small ? 2 : 3, height: small ? 20 : 44 }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`wv-bar ${playing ? 'playing' : ''}`}
          style={{ width: small ? 2 : 3, height: playing ? undefined : small ? 5 : 10, opacity: playing ? 1 : 0.35 }} />
      ))}
    </div>
  );
}

interface ReaderScreenProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}

export function ReaderScreen({ theme, setTheme }: ReaderScreenProps) {
  const navigate = useNavigate();
  const { storyId: storyIdParam, chapterId: chapterIdParam } = useParams();
  const storyId = Number(storyIdParam) || 1;
  const initialChapterId = Number(chapterIdParam) || 1;
  
  const story = STORIES.find(s => s.id === storyId) || STORIES[0];
  const [chapterId, setChapterId] = useState(initialChapterId);
  const [fontSize, setFontSize] = useState(() => +(localStorage.getItem('rd_fs') || 18));
  const [lineH, setLineH] = useState(() => +(localStorage.getItem('rd_lh') || 1.85));
  const [fontFam, setFontFam] = useState(() => localStorage.getItem('rd_ff') || 'lora');
  const [colW, setColW] = useState(() => +(localStorage.getItem('rd_cw') || 680));
  const [progress, setProgress] = useState(0);
  const [headerVis, setHeaderVis] = useState(true);
  const [panel, setPanel] = useState<string | null>(null); // 'toc'|'settings'|'bookmarks'
  const [settingsTab, setSettingsTab] = useState('display');
  const [audioMode, setAudioMode] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioFull, setAudioFull] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0.18);
  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const [hlPara, setHlPara] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [selPopup, setSelPopup] = useState<{ x: number, y: number } | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [focus, setFocus] = useState(false);
  const [volume, setVolume] = useState(80);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const audioTimer = useRef<any>(null);
  const toastTimer = useRef<any>(null);
  const [content, setContent] = useState<{ paragraphs: string[] }>({ paragraphs: ['Đang tải nội dung...'] });
  
  useEffect(() => {
    // When URL param changes, update local state
    if (initialChapterId !== chapterId) {
      setChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    // Load markdown content
    const loadedContent = getChapterContent(chapterId);
    if (loadedContent) {
      setContent(loadedContent);
    } else {
      setContent({ paragraphs: ['Không tìm thấy nội dung chương này.'] });
    }
  }, [chapterId]);

  const chapter = story?.chapters?.find(c => c.id === chapterId) || { title: 'Chương ' + chapterId, id: chapterId, words: 0, date: '' };
  const totalChapters = getTotalChapters() || story?.chapters?.length || story?.totalChapters || 10;

  const fontMap: Record<string, string> = {
    lora: "'Lora',Georgia,serif", crimson: "'Crimson Pro','Times New Roman',serif",
    source: "'Source Serif 4',Georgia,serif", dmsans: "'DM Sans',system-ui,sans-serif"
  };

  const SPEEDS = [0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
  useEffect(() => { localStorage.setItem('rd_fs', String(fontSize)); }, [fontSize]);
  useEffect(() => { localStorage.setItem('rd_lh', String(lineH)); }, [lineH]);
  useEffect(() => { localStorage.setItem('rd_ff', fontFam); }, [fontFam]);
  useEffect(() => { localStorage.setItem('rd_cw', String(colW)); }, [colW]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setProgress(0); setHlPara(0); setAudioProgress(0);
  }, [chapterId]);

  useEffect(() => {
    const el = scrollRef.current; if (!el) return;
    const h = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const pct = scrollTop / (scrollHeight - clientHeight);
      setProgress(Math.round(pct * 100));
      setShowTop(scrollTop > 300);
      if (!focus) {
        const d = scrollTop - lastY.current;
        if (d > 10) setHeaderVis(false);
        else if (d < -10) setHeaderVis(true);
        lastY.current = scrollTop;
      }
    };
    el.addEventListener('scroll', h, { passive: true });
    return () => el.removeEventListener('scroll', h);
  }, [focus]);

  useEffect(() => {
    if (audioPlaying) {
      audioTimer.current = setInterval(() => {
        setAudioProgress(p => { if (p >= 1) { setAudioPlaying(false); return 0; } return p + 0.0008; });
        setHlPara(p => (p + 1) % content.paragraphs.length);
      }, 600);
    } else clearInterval(audioTimer.current);
    return () => clearInterval(audioTimer.current);
  }, [audioPlaying, content.paragraphs.length]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setPanel(null); setAudioFull(false); setSelPopup(null); }
      if (e.key === ' ' && audioMode) { e.preventDefault(); setAudioPlaying(p => !p); }
      if (e.key === 'f') setFocus(f => !f);
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [audioMode]);

  useEffect(() => {
    const h = () => {
      const s = window.getSelection();
      if (s && s.toString().length > 3) {
        const r = s.getRangeAt(0).getBoundingClientRect();
        setSelPopup({ x: r.left + r.width / 2, y: r.top - 8 });
      } else setSelPopup(null);
    };
    document.addEventListener('mouseup', h);
    return () => document.removeEventListener('mouseup', h);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg); clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const audioTime = (frac: number) => {
    const s = Math.floor(frac * 18 * 60);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  const goChapter = (id: number) => {
    if (id < 1 || id > totalChapters) return;
    navigate(`/reader/${storyId}/${id}`);
    setPanel(null);
  };

  const togglePanel = (n: string) => setPanel(p => p === n ? null : n);

  const isDark = theme === 'dark' || theme === 'amoled';

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Global theme for reader */}

      {/* Overlay */}
      {panel && !audioFull && (
        <div style={{ position: 'fixed', inset: 0, background: 'oklch(0 0 0/0.4)', zIndex: 50, backdropFilter: 'blur(2px)' }}
          onClick={() => setPanel(null)} />
      )}

      {/* ── AUDIO FULLSCREEN ── */}
      {audioFull && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--bg)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <button className="icon-btn" style={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40 }} onClick={() => setAudioFull(false)}>
            <Ic.Shrink size={18}/>
          </button>
          <div style={{ width: 200, height: 200, borderRadius: 24, background: `linear-gradient(135deg,${story?.color1 || '#c4780a'},${story?.color2 || '#7c2d12'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, boxShadow: '0 20px 60px oklch(0.72 0.12 60/0.3)', marginBottom: 32, animation: 'rdGlow 3s ease-in-out infinite' }}>📖</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{chapter.title}</div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32 }}>{story?.title} · {story?.author}</div>
          <div style={{ width: '100%', maxWidth: 400, padding: '0 32px' }}>
            <div style={{ height: 4, background: 'var(--border)', borderRadius: 99, cursor: 'pointer', position: 'relative', marginBottom: 8 }}>
              <div style={{ height: '100%', width: `${audioProgress * 100}%`, background: 'var(--accent)', borderRadius: 99 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 28 }}>
              <span>{audioTime(audioProgress)}</span><span>18:00</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
              <button className="rd-ctrl-btn" onClick={() => setAudioProgress(p => Math.max(0, p - 0.05))}><Ic.SkipBack size={18}/></button>
              <button className="rd-play-btn" onClick={() => setAudioPlaying(p => !p)}>
                {audioPlaying ? <Ic.Pause size={24} /> : <Ic.Play size={24} />}
              </button>
              <button className="rd-ctrl-btn" onClick={() => setAudioProgress(p => Math.min(1, p + 0.05))}><Ic.SkipFwd size={18}/></button>
              <button className="speed-pill" onClick={() => setAudioSpeed(s => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}>{audioSpeed}x</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 28 }}>
              <Ic.Volume size={16} />
              <input type="range" min="0" max="100" value={volume} onChange={e => setVolume(+e.target.value)} style={{ flex: 1 }} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 28 }}>{volume}%</span>
            </div>
          </div>
          <div style={{ marginTop: 32, opacity: 0.6 }}><Waveform playing={audioPlaying} count={18} /></div>
        </div>
      )}

      {/* ── TOC PANEL ── */}
      <div className={`rd-panel rd-panel-left ${panel === 'toc' ? 'open' : ''}`}>
        <div className="rd-panel-hd"><span className="rd-panel-title">Mục lục</span><button className="icon-btn" onClick={() => setPanel(null)}><Ic.Close size={18}/></button></div>
        <div className="rd-panel-body">
          {story?.chapters?.map(ch => (
            <div key={ch.id} className={`rd-ch-item ${ch.id === chapterId ? 'active' : ''} ${story.readChapters?.includes(ch.id) ? 'read' : ''}`}
              onClick={() => goChapter(ch.id)}>
              <span className="rd-ch-num">{String(ch.id).padStart(2, '0')}</span>
              <span className="rd-ch-name">{ch.title}</span>
              {story.readChapters?.includes(ch.id) && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, opacity: ch.id === chapterId ? 1 : 0.5 }} />}
            </div>
          ))}
        </div>
      </div>

      {/* ── SETTINGS PANEL ── */}
      <div className={`rd-panel rd-panel-right ${panel === 'settings' ? 'open' : ''}`}>
        <div className="rd-panel-hd"><span className="rd-panel-title">Cài đặt đọc</span><button className="icon-btn" onClick={() => setPanel(null)}><Ic.Close size={18}/></button></div>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', padding: '0 8px' }}>
          {[['display', 'Hiển thị'], ['text', 'Văn bản'], ['audio', 'Âm thanh']].map(([k, l]) => (
            <button key={k} onClick={() => setSettingsTab(k)} style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: settingsTab === k ? 'var(--accent)' : 'var(--text-muted)', borderBottom: settingsTab === k ? '2px solid var(--accent)' : '2px solid transparent', background: 'none', cursor: 'pointer', fontFamily: 'var(--ui-font)' }}>{l}</button>
          ))}
        </div>
        <div className="rd-panel-body">
          {settingsTab === 'display' && (
            <>
              <div className="rd-setting-row">
                <div className="rd-setting-label">Chủ đề màu sắc</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                  {[{ id: 'light', label: 'Sáng', bg: '#faf9f7' }, { id: 'sepia', label: 'Nâu', bg: '#f0e8d8' }, { id: 'dark', label: 'Tối', bg: '#1a1e2e' }, { id: 'amoled', label: 'AMOLED', bg: '#0a0a0a' }].map(t => (
                    <button key={t.id} onClick={() => setTheme(t.id)} style={{ borderRadius: 8, padding: '8px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer', border: `1.5px solid ${theme === t.id ? 'var(--accent)' : 'var(--border)'}`, background: 'none' }}>
                      <div style={{ width: 36, height: 24, borderRadius: 6, background: t.bg, border: '1px solid oklch(0 0 0/0.1)' }} />
                      <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--ui-font)' }}>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="rd-setting-row">
                <div className="rd-setting-label">Độ rộng cột chữ</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button className="rd-adj-btn" onClick={() => setColW(w => Math.max(480, w - 40))}>←</button>
                  <input type="range" min="480" max="900" step="40" value={colW} onChange={e => setColW(+e.target.value)} style={{ flex: 1 }} />
                  <button className="rd-adj-btn" onClick={() => setColW(w => Math.min(900, w + 40))}>→</button>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 40 }}>{colW}px</span>
                </div>
              </div>
            </>
          )}
          {settingsTab === 'text' && (
            <>
              <div className="rd-setting-row">
                <div className="rd-setting-label">Phông chữ</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[{ id: 'lora', name: 'Lora' }, { id: 'crimson', name: 'Crimson Pro' }, { id: 'source', name: 'Source Serif 4' }, { id: 'dmsans', name: 'DM Sans' }].map(f => (
                    <button key={f.id} onClick={() => setFontFam(f.id)} style={{ padding: '10px 14px', borderRadius: 8, border: `1.5px solid ${fontFam === f.id ? 'var(--accent)' : 'var(--border)'}`, background: fontFam === f.id ? 'var(--accent-soft)' : 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--ui-font)' }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: fontFam === f.id ? 'var(--accent)' : 'var(--text-muted)', marginBottom: 2 }}>{f.name}</div>
                      <div style={{ fontSize: 15, color: 'var(--text)', fontFamily: fontMap[f.id] }}>Vùng đất không tên</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="rd-setting-row">
                <div className="rd-setting-label">Cỡ chữ</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button className="rd-adj-btn" onClick={() => setFontSize(s => Math.max(14, s - 1))}>A−</button>
                  <input type="range" min="14" max="28" value={fontSize} onChange={e => setFontSize(+e.target.value)} style={{ flex: 1 }} />
                  <button className="rd-adj-btn" onClick={() => setFontSize(s => Math.min(28, s + 1))}>A+</button>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 32 }}>{fontSize}px</span>
                </div>
              </div>
              <div className="rd-setting-row">
                <div className="rd-setting-label">Khoảng cách dòng</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button className="rd-adj-btn" onClick={() => setLineH(h => Math.max(1.4, +(h - 0.1).toFixed(1)))}>−</button>
                  <input type="range" min="1.4" max="2.4" step="0.05" value={lineH} onChange={e => setLineH(+e.target.value)} style={{ flex: 1 }} />
                  <button className="rd-adj-btn" onClick={() => setLineH(h => Math.min(2.4, +(h + 0.1).toFixed(1)))}>+</button>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 28 }}>{lineH.toFixed(1)}</span>
                </div>
              </div>
            </>
          )}
          {settingsTab === 'audio' && (
            <div className="rd-setting-row">
              <div className="rd-setting-label">Tốc độ đọc</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {SPEEDS.map(s => (
                  <button key={s} onClick={() => setAudioSpeed(s)} style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: `1.5px solid ${audioSpeed === s ? 'var(--accent)' : 'var(--border)'}`, background: audioSpeed === s ? 'var(--accent-soft)' : 'none', color: audioSpeed === s ? 'var(--accent)' : 'var(--text-muted)', cursor: 'pointer', fontFamily: 'var(--ui-font)' }}>{s}x</button>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <div className="rd-setting-label">Âm lượng</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Ic.Volume size={16} />
                  <input type="range" min="0" max="100" value={volume} onChange={e => setVolume(+e.target.value)} style={{ flex: 1 }} />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{volume}%</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── HEADER ── */}
      {!audioFull && (
        <header className={`rd-header ${headerVis ? '' : 'hidden'}`}>
          <button className="icon-btn" onClick={() => navigate(`/story/${storyId}`)}>
            <Ic.ChevLeft size={18}/>
          </button>
          <button className="icon-btn rd-toc-btn" onClick={() => togglePanel('toc')} style={{ color: panel === 'toc' ? 'var(--accent)' : undefined }}>
            <Ic.List size={18}/>
          </button>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', lineHeight: 1.2 }}>{story?.title}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Ch.{chapterId}: {chapter.title}</div>
          </div>
          <button className="icon-btn" style={{ color: audioMode ? 'var(--accent)' : undefined }}
            onClick={() => { setAudioMode(a => !a); if (!audioMode) showToast('🎧 Chế độ nghe truyện'); }}>
            <Ic.Audio size={18}/>
          </button>
          <button className="icon-btn" style={{ color: panel === 'settings' ? 'var(--accent)' : undefined }} onClick={() => togglePanel('settings')}>
            <Ic.Settings size={18}/>
          </button>
        </header>
      )}

      {/* ── PROGRESS ── */}
      {!audioFull && (
        <div style={{ position: 'fixed', top: headerVis ? 52 : 0, left: 0, right: 0, zIndex: 30, height: 3, background: 'var(--border)', transition: 'top 0.4s' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', transition: 'width 0.1s linear', borderRadius: '0 99px 99px 0' }} />
        </div>
      )}

      {/* ── READING AREA ── */}
      {!audioFull && (
        <div ref={scrollRef} className="rd-scroll-area">
          <div style={{ maxWidth: colW, margin: '0 auto', padding: '40px 24px 100px', fontFamily: fontMap[fontFam] }}>
            {/* Chapter heading */}
            <div style={{ textAlign: 'center', paddingBottom: 40, borderBottom: '1px solid var(--border)', marginBottom: 36 }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>CHƯƠNG {chapterId}</div>
              <h1 style={{ fontSize: 28, lineHeight: 1.3, color: 'var(--text)', fontWeight: 600, marginBottom: 8 }}>{chapter.title}</h1>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Ic.Clock size={12} />~{Math.ceil(content.paragraphs.join('').length / 200)} phút đọc</span>
                <span style={{ color: 'var(--border)' }}>·</span>
                <span>{content.paragraphs.join('').length.toLocaleString()} ký tự</span>
              </div>
            </div>

            {/* Body */}
            <div>
              {content.paragraphs.map((para, i) => (
                <p key={i} style={{
                  marginBottom: '1.4em', textAlign: 'justify', lineHeight: lineH, fontSize: fontSize,
                  color: 'var(--text)', fontFamily: fontMap[fontFam],
                  background: audioMode && hlPara === i ? 'var(--accent-soft)' : 'transparent',
                  borderRadius: audioMode && hlPara === i ? 6 : 0,
                  padding: audioMode && hlPara === i ? '4px 8px' : '0',
                  marginLeft: audioMode && hlPara === i ? -8 : 0,
                  transition: 'background 0.3s, padding 0.3s',
                  ...(i === 0 ? {} : {}),
                }}>
                  {i === 0 ? (
                    <><span style={{ float: 'left', fontSize: fontSize * 3.6, lineHeight: 0.82, fontWeight: 700, paddingRight: 8, paddingTop: 4, color: 'var(--accent)', fontFamily: fontMap[fontFam] }}>{para[0]}</span>{para.slice(1)}</>
                  ) : para}
                </p>
              ))}
            </div>

            {/* Chapter nav */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '32px 0', borderTop: '1px solid var(--border)', marginTop: 20, gap: 16 }}>
              <button className="rd-nav-btn" onClick={() => goChapter(chapterId - 1)} disabled={chapterId <= 1} style={{ opacity: chapterId <= 1 ? 0.4 : 1 }}>
                <Ic.ChevLeft size={16} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 10, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Trước</span>
                  <span style={{ fontSize: 13 }}>{story?.chapters?.[chapterId - 2]?.title || '—'}</span>
                </div>
              </button>
              <span style={{ fontSize: 12, color: 'var(--text-light)', whiteSpace: 'nowrap' }}>{chapterId}/{story?.chapters?.length || totalChapters}</span>
              <button className="rd-nav-btn rd-nav-next" onClick={() => goChapter(chapterId + 1)} disabled={chapterId >= totalChapters} style={{ opacity: chapterId >= totalChapters ? 0.4 : 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
                  <span style={{ fontSize: 10, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Tiếp theo</span>
                  <span style={{ fontSize: 13 }}>{story?.chapters?.[chapterId]?.title || '—'}</span>
                </div>
                <Ic.ChevRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MINI AUDIO PLAYER ── */}
      {audioMode && !audioFull && (
        <div className="rd-mini-player">
          <Waveform playing={audioPlaying} count={8} small />
          {audioPlaying ? (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{chapter.title}</div>
                <div style={{ height: 3, background: 'var(--border)', borderRadius: 99 }}>
                  <div style={{ height: '100%', width: `${audioProgress * 100}%`, background: 'var(--accent)', borderRadius: 99 }} />
                </div>
              </div>
              <button className="speed-pill" onClick={() => setAudioSpeed(s => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}>{audioSpeed}x</button>
              <button className="icon-btn" style={{ color: 'var(--accent)' }} onClick={() => setAudioPlaying(false)}><Ic.Pause size={18}/></button>
            </>
          ) : (
            <>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>Nghe truyện</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Ch.{chapterId} · {audioSpeed}x</div>
              </div>
              <button className="icon-btn" style={{ background: 'var(--accent)', color: 'white', borderRadius: 8, width: 34, height: 34 }} onClick={() => setAudioPlaying(true)}><Ic.Play size={16} /></button>
            </>
          )}
          <button className="icon-btn" onClick={() => setAudioFull(true)}><Ic.Expand size={18}/></button>
        </div>
      )}

      {/* ── FOOTER ── */}
      {!audioFull && (
        <footer className={`rd-footer ${headerVis ? '' : 'hidden'}`}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-muted)' }}>
            <Ic.Clock size={12} />~{Math.max(1, Math.ceil(content.paragraphs.join('').length / 200 * (1 - progress / 100)))} phút còn lại
          </span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 12, color: 'var(--text-light)' }}>{progress}%</span>
          <div style={{ width: 1, height: 12, background: 'var(--border)', margin: '0 8px' }} />
          <button onClick={() => setTheme(t => t === 'light' ? 'dark' : t === 'dark' ? 'sepia' : t === 'sepia' ? 'amoled' : 'light')}
            style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', cursor: 'pointer', background: 'none', border: 'none', fontFamily: 'var(--ui-font)', fontSize: 12 }}>
            {isDark ? <Ic.Sun size={14} /> : <Ic.Moon size={14} />}
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, color: bookmarked ? 'var(--accent)' : 'var(--text-muted)', cursor: 'pointer', background: 'none', border: 'none' }}
            onClick={() => { setBookmarked(b => !b); showToast(bookmarked ? 'Đã bỏ đánh dấu' : '🔖 Đã lưu đánh dấu'); }}>
            <Ic.Bookmark filled={bookmarked} size={14} />
          </button>
        </footer>
      )}

      {/* ── QUICK ACTIONS ── */}
      {!audioFull && !panel && (
        <div style={{ position: 'fixed', right: 16, bottom: 64, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 35 }}>
          {showTop && (
            <button className="qa-btn" onClick={() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }}><Ic.ArrowUp size={15} /></button>
          )}
          <button className={`qa-btn ${panel === 'bookmarks' ? 'qa-active' : ''}`} onClick={() => togglePanel('bookmarks')}><Ic.Bookmark size={15} /></button>
        </div>
      )}

      {/* ── SELECTION POPUP ── */}
      {selPopup && (
        <div style={{ position: 'fixed', left: selPopup.x, top: selPopup.y, transform: 'translateX(-50%)', background: 'var(--text)', borderRadius: 10, padding: '6px 4px', display: 'flex', gap: 2, zIndex: 70, boxShadow: '0 8px 32px oklch(0 0 0/0.25)', animation: 'fadeUp 0.15s ease' }}>
          {[
            { label: 'Đánh dấu', action: () => showToast('🔖 Đã lưu') },
            { label: 'Tô màu', action: () => showToast('🟡 Đã tô màu') },
            { label: 'Sao chép', action: () => { showToast('📋 Đã sao chép'); window.getSelection()?.removeAllRanges(); } },
            { label: 'Ghi chú', action: () => showToast('✏️ Đã thêm ghi chú') },
          ].map(b => (
            <button key={b.label} onClick={() => { b.action(); setSelPopup(null); }}
              style={{ padding: '6px 10px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: 'var(--bg)', cursor: 'pointer', background: 'none', fontFamily: 'var(--ui-font)', whiteSpace: 'nowrap', transition: 'background 0.15s' }}
              onMouseEnter={(e: any) => e.target.style.background = 'oklch(1 0 0/0.12)'}
              onMouseLeave={(e: any) => e.target.style.background = 'none'}
            >{b.label}</button>
          ))}
        </div>
      )}

      {/* ── TOAST ── */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 80, left: '50%', transform: 'translateX(-50%)', background: 'var(--text)', color: 'var(--bg)', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 200, animation: 'fadeUp 0.2s ease', whiteSpace: 'nowrap', boxShadow: '0 8px 32px oklch(0 0 0/0.2)', pointerEvents: 'none' }}>{toast}</div>
      )}
    </div>
  );
}
