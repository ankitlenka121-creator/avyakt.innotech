function TabIcon({ name }) {
  if (name === 'home') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    );
  }
  if (name === 'domains') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    );
  }
  if (name === 'events') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M3 10h18M8 2v4M16 2v4" />
      </svg>
    );
  }
  if (name === 'recruitment') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10.5" r="1.5" />
        <path d="M21 15l-5-4-4 3-3-2-6 5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function MobileBottomNav({ activeSection, onOpenJoin }) {
  const tabs = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'domains', label: 'Domains', href: '#domains' },
    { id: 'events', label: 'Events', href: '#events' },
    { id: 'recruitment', label: 'Moments', href: '#recruitment' },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      {tabs.map((tab) => {
        const isActive =
          activeSection === tab.id || (tab.id === 'events' && activeSection === 'about');
        return (
          <a
            key={tab.id}
            href={tab.href}
            className={`mobile-bottom-nav__item ${isActive ? 'mobile-bottom-nav__item--active' : ''}`}
          >
            <TabIcon name={tab.id} />
            <span>{tab.label}</span>
          </a>
        );
      })}
      <button
        type="button"
        className="mobile-bottom-nav__item mobile-bottom-nav__item--cta"
        onClick={onOpenJoin}
      >
        <TabIcon name="join" />
        <span>Join</span>
      </button>
    </nav>
  );
}

export default MobileBottomNav;
