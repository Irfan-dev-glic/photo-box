import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { BoothPage } from './pages/BoothPage';
import { BoothResultPage } from './pages/BoothResultPage';
import { FramesPage } from './pages/FramesPage';
import { FrameDetailPage } from './pages/FrameDetailPage';
import { FrameCreatePage } from './pages/FrameCreatePage';
import { AppsPage } from './pages/AppsPage';
import { AboutPage, FaqPage, LegalPage, LoginPage, SeoGuidePage } from './pages/InfoPages';

function RouteView() {
  const { path } = useApp();
  const cleanPath = path.split('?')[0].replace(/^\/(id|en)(?=\/|$)/, '') || '/';

  if (cleanPath === '/' || cleanPath === '') {
    return <LandingPage />;
  }
  if (cleanPath === '/booth') {
    return <BoothPage />;
  }
  if (cleanPath.startsWith('/booth/result/')) {
    const token = cleanPath.replace('/booth/result/', '').split('/')[0];
    return <BoothResultPage token={token} />;
  }
  if (cleanPath === '/frames') {
    return <FramesPage />;
  }
  if (cleanPath === '/frames/create') {
    return <FrameCreatePage />;
  }
  if (cleanPath.startsWith('/frames/')) {
    const id = Number(cleanPath.replace('/frames/', '').split('/')[0]);
    return <FrameDetailPage frameId={Number.isFinite(id) ? id : 150} />;
  }
  if (cleanPath === '/apps' || cleanPath === '/download' || cleanPath === '/funcambooth') {
    return <AppsPage />;
  }
  if (cleanPath === '/faq') {
    return <FaqPage />;
  }
  if (cleanPath === '/about') {
    return <AboutPage />;
  }
  if (cleanPath === '/privacy') {
    return <LegalPage kind="privacy" />;
  }
  if (cleanPath === '/terms' || cleanPath === '/disclaimer') {
    return <LegalPage kind="terms" />;
  }
  if (cleanPath === '/login' || cleanPath === '/register') {
    return <LoginPage />;
  }
  if (
    [
      '/photobooth-online',
      '/photobooth-laptop',
      '/photobooth-hp',
      '/photobooth-tablet',
      '/photobooth-ipad',
      '/webcam-filter-lucu',
      '/foto-webcam-online',
    ].includes(cleanPath)
  ) {
    return <SeoGuidePage route={cleanPath} />;
  }

  return <LandingPage />;
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[var(--ink)] text-[var(--text)]">
        <Navbar />
        <main className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}
