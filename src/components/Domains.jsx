import { TECHNICAL_DOMAINS } from '../data/clubData';

function DomainIcon({ type }) {
  if (type === 'code') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="domain-card__svg" aria-hidden="true">
        <path d="M11 9L4 16L11 23" stroke="#FF5E00" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 9L28 16L21 23" stroke="#FF5E00" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 6L14 26" stroke="#FF5E00" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'brain') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="domain-card__svg" aria-hidden="true">
        <circle cx="16" cy="16" r="5" stroke="#FF5E00" strokeWidth="2.3" />
        <circle cx="6" cy="10" r="2.2" fill="#FF5E00" />
        <circle cx="26" cy="10" r="2.2" fill="#FF5E00" />
        <circle cx="6" cy="22" r="2.2" fill="#FF5E00" />
        <circle cx="26" cy="22" r="2.2" fill="#FF5E00" />
        <path d="M8 11L12 14M24 11L20 14M8 21L12 18M24 21L20 18" stroke="#FF5E00" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'palette') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="domain-card__svg" aria-hidden="true">
        <path
          d="M16 4C9.4 4 4 9 4 15.2C4 20.6 8.3 25 13.7 25H15.8C17.1 25 18 26 18 27.2C18 27.6 18.3 28 18.8 28C24.2 28 28 22.8 28 16C28 9.4 22.6 4 16 4Z"
          fill="#FF5E00"
        />
        <circle cx="11" cy="13" r="1.8" fill="#0E0F11" />
        <circle cx="16" cy="10.5" r="1.8" fill="#0E0F11" />
        <circle cx="21" cy="13" r="1.8" fill="#0E0F11" />
        <circle cx="20.5" cy="19" r="2.1" fill="#0E0F11" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" className="domain-card__svg" aria-hidden="true">
      <path d="M9 6H23V13C23 16.9 19.9 20 16 20C12.1 20 9 16.9 9 13V6Z" fill="#FF5E00" />
      <path d="M9 8H5V11C5 13.2 6.8 15 9 15" stroke="#FF5E00" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M23 8H27V11C27 13.2 25.2 15 23 15" stroke="#FF5E00" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M16 20V25M11 26H21" stroke="#FF5E00" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function Domains({ onSelectDomain }) {
  return (
    <section className="domains" id="domains">
      <div className="domains__grid-bg" aria-hidden="true" />
      <div className="domains__inner">
        <div className="domains__intro">
          <h2 className="domains__heading">
            <span>OUR</span>
            <span>TECHNICAL</span>
            <span className="text-orange">DOMAINS</span>
          </h2>
          <p className="domains__sub">Explore. Learn. Grow.</p>
          <span className="domains__rule" aria-hidden="true" />
        </div>

        <div className="domains__cards">
          {TECHNICAL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              className="domain-card"
              onClick={() => onSelectDomain(domain)}
            >
              <img
                src={domain.image}
                alt={`${domain.title} visual`}
                className="domain-card__bg"
              />
              <div className="domain-card__overlay" aria-hidden="true" />
              <div className="domain-card__content">
                <div className="domain-card__top">
                  <DomainIcon type={domain.icon} />
                </div>
                <div className="domain-card__bottom">
                  <div>
                    <h3 className="domain-card__title">{domain.title}</h3>
                    <p className="domain-card__subtitle">{domain.subtitle}</p>
                  </div>
                  <span className="domain-card__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Domains;
