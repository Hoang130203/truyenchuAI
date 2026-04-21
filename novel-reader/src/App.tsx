import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AppNav } from './components/Nav';
import { HomeScreen } from './components/Home';
import { StoryScreen } from './components/Story';
import { ReaderScreen } from './components/Reader';
import { SearchScreen } from './components/Search';
import { LibraryScreen } from './components/Library';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('novelit_global_theme') || 'light');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('novelit_global_theme', theme);
  }, [theme]);

  const isReader = location.pathname.startsWith('/reader');

  return (
    <div key={location.pathname} style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      {!isReader && <AppNav theme={theme} setTheme={setTheme} />}
      <main style={{ paddingTop: isReader ? 0 : 'var(--nav-h)' }}>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/story/:storyId" element={<StoryScreen />} />
          <Route path="/reader/:storyId/:chapterId" element={<ReaderScreen theme={theme} setTheme={setTheme} />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/library" element={<LibraryScreen />} />
        </Routes>
      </main>
    </div>
  );
}
