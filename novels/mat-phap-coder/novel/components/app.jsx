// components/app.jsx
const { useState: appState, useEffect: appEffect, useCallback: appCb } = React;

function App() {
  const [route, setRoute] = appState(() => {
    try { return JSON.parse(localStorage.getItem('novelit_route') || '{"screen":"home"}'); }
    catch { return { screen:'home' }; }
  });
  const [theme, setTheme] = appState(() => localStorage.getItem('novelit_global_theme') || 'light');

  appEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('novelit_global_theme', theme);
  }, [theme]);

  // Restore theme on reader exit
  appEffect(() => {
    if (route.screen !== 'reader') {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [route.screen]);

  const navigate = appCb((newRoute) => {
    setRoute(newRoute);
    localStorage.setItem('novelit_route', JSON.stringify(newRoute));
    window.scrollTo({ top: 0 });
  }, []);

  const screen = route.screen || 'home';
  const isReader = screen === 'reader';

  return (
    <div key={`${screen}-${route.storyId}-${route.chapterId}`} style={{ minHeight:'100vh', background:'var(--bg)', color:'var(--text)' }}>
      {!isReader && <AppNav route={route} navigate={navigate} theme={theme} setTheme={setTheme}/>}
      <main style={{ paddingTop: isReader ? 0 : 'var(--nav-h)' }}>
        {screen === 'home'    && <HomeScreen    navigate={navigate} theme={theme}/>}
        {screen === 'story'   && <StoryScreen   storyId={route.storyId} navigate={navigate}/>}
        {screen === 'reader'  && <ReaderScreen  storyId={route.storyId} chapterId={route.chapterId || 1} navigate={navigate}/>}
        {screen === 'search'  && <SearchScreen  query={route.query} navigate={navigate}/>}
        {screen === 'library' && <LibraryScreen navigate={navigate}/>}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
