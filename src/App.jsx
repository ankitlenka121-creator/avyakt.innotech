import { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Domains from './components/Domains';
import AboutAndEvents from './components/AboutAndEvents';
import MomentsAndContact from './components/MomentsAndContact';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import {
  AboutModal,
  DomainModal,
  EventsModal,
  IntroModal,
  JoinModal,
} from './components/Modals';
import { NAV_LINKS, TECHNICAL_DOMAINS } from './data/clubData';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [joinOpen, setJoinOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const handleInstalled = () => setInstallPrompt(null);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <Navbar
        activeSection={activeSection}
        onOpenJoin={() => setJoinOpen(true)}
        canInstall={Boolean(installPrompt)}
        onInstall={handleInstallApp}
      />

      <main>
        <Hero onOpenIntro={() => setIntroOpen(true)} />
        <Domains onSelectDomain={(domain) => setSelectedDomain(domain)} />
        <AboutAndEvents
          onOpenAbout={() => setAboutOpen(true)}
          onOpenEvents={() => setEventsOpen(true)}
        />
        <MomentsAndContact onOpenJoin={() => setJoinOpen(true)} />
      </main>

      <Footer />

      <MobileBottomNav activeSection={activeSection} onOpenJoin={() => setJoinOpen(true)} />

      {joinOpen && (
        <JoinModal domains={TECHNICAL_DOMAINS} onClose={() => setJoinOpen(false)} />
      )}
      {introOpen && (
        <IntroModal
          onClose={() => setIntroOpen(false)}
          onJoin={() => setJoinOpen(true)}
        />
      )}
      {selectedDomain && (
        <DomainModal
          domain={selectedDomain}
          onClose={() => setSelectedDomain(null)}
          onJoin={() => setJoinOpen(true)}
        />
      )}
      {eventsOpen && <EventsModal onClose={() => setEventsOpen(false)} />}
      {aboutOpen && (
        <AboutModal
          onClose={() => setAboutOpen(false)}
          onJoin={() => setJoinOpen(true)}
        />
      )}
    </div>
  );
}

export default App;
