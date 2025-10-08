import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <Home />;
    } else if (currentPath === '/services') {
      return <Services />;
    } else if (currentPath === '/services/strategic-planning') {
      return <ServiceDetail serviceKey="strategic-planning" />;
    } else if (currentPath === '/services/digital-transformation') {
      return <ServiceDetail serviceKey="digital-transformation" />;
    } else if (currentPath === '/services/process-optimization') {
      return <ServiceDetail serviceKey="process-optimization" />;
    } else if (currentPath === '/services/change-management') {
      return <ServiceDetail serviceKey="change-management" />;
    } else if (currentPath === '/about') {
      return <About />;
    } else if (currentPath === '/contact') {
      return <Contact />;
    }
    return <Home />;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header currentPath={currentPath} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
