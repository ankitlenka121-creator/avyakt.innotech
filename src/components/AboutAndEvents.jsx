import clubRecruitmentPanel from '../assets/club-recruitment-panel.jpg';
import eventAiImg from '../assets/event-ai.jpg';
import { CLUB_STATS, UPCOMING_EVENTS } from '../data/clubData';

function StatIcon({ type }) {
  if (type === 'users') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="stat-row__icon" aria-hidden="true">
        <circle cx="16" cy="10" r="4" stroke="#0E0F11" strokeWidth="2" />
        <path d="M9 24C9 20.1 12.1 17 16 17C19.9 17 23 20.1 23 24" stroke="#0E0F11" strokeWidth="2" strokeLinecap="round" />
        <circle cx="7" cy="12" r="2.5" stroke="#0E0F11" strokeWidth="1.8" />
        <path d="M3 22C3 19.5 4.8 17.5 7.2 17.5" stroke="#0E0F11" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="25" cy="12" r="2.5" stroke="#0E0F11" strokeWidth="1.8" />
        <path d="M29 22C29 19.5 27.2 17.5 24.8 17.5" stroke="#0E0F11" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'calendar') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="stat-row__icon" aria-hidden="true">
        <rect x="4" y="6" width="24" height="21" rx="2" stroke="#0E0F11" strokeWidth="2" />
        <path d="M4 12H28M10 3V8M22 3V8" stroke="#0E0F11" strokeWidth="2" strokeLinecap="round" />
        <rect x="9" y="16" width="3" height="3" fill="#0E0F11" />
        <rect x="14.5" y="16" width="3" height="3" fill="#0E0F11" />
        <rect x="20" y="16" width="3" height="3" fill="#0E0F11" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" className="stat-row__icon" aria-hidden="true">
      <path d="M10 6H22V13C22 16.3 19.3 19 16 19C12.7 19 10 16.3 10 13V6Z" stroke="#0E0F11" strokeWidth="2" />
      <path d="M10 8H6V11C6 13 7.8 14.5 10 14.5M22 8H26V11C26 13 24.2 14.5 22 14.5" stroke="#0E0F11" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 19V25M11 26H21" stroke="#0E0F11" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function AboutAndEvents({ onOpenAbout, onOpenEvents }) {
  const featuredEvent = UPCOMING_EVENTS[0];

  return (
    <section className="about-events" id="about">
      <div className="about-events__grid">
        {/* Left angled club photo with orange geometric slashes */}
        <div className="about-events__photo-col">
          <div className="about-photo-frame">
            <div className="about-photo-frame__stripes-left" aria-hidden="true" />
            <div className="about-photo-frame__stripes-right" aria-hidden="true" />
            <img
              src={clubRecruitmentPanel}
              alt="Innotech Club 2026 recruitment panel at GIET University"
              className="about-photo-frame__img"
            />
            <span className="about-photo-frame__badge">INNOTECH // GIETU</span>
          </div>
        </div>

        {/* Middle-left About block */}
        <div className="about-events__about-col">
          <p className="about-eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            ABOUT INNOTECH
          </p>
          <h2 className="about-heading">
            A CLUB FOR
            <span className="text-orange">INNOVATORS</span>
          </h2>
          <p className="about-copy">
            Innotech Nexus is the official technology club of{' '}
            <span className="underline-orange">our college</span> (CSE Dept., GIET University),
            driven by a passion for innovation, learning and community.
          </p>
          <button type="button" className="btn-outline about-btn" onClick={onOpenAbout}>
            Know More <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* Middle-right Stats column */}
        <div className="about-events__stats-col">
          {CLUB_STATS.map((stat) => (
            <div key={stat.id} className="stat-row">
              <StatIcon type={stat.icon} />
              <div>
                <div className="stat-row__value">{stat.value}</div>
                <div className="stat-row__label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Upcoming Events column */}
        <div className="about-events__events-col" id="events">
          <div className="events-header">
            <h3 className="events-header__title">UPCOMING EVENTS</h3>
            <button type="button" className="events-header__link" onClick={onOpenEvents}>
              View All <span aria-hidden="true">→</span>
            </button>
          </div>

          <div
            className="featured-event-card"
            role="button"
            tabIndex={0}
            onClick={onOpenEvents}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenEvents();
              }
            }}
          >
            <div className="event-date-box">
              <span className="event-date-box__day">{featuredEvent.day}</span>
              <span className="event-date-box__month">{featuredEvent.month}</span>
            </div>

            <div className="featured-event-card__info">
              <h4 className="featured-event-card__title">{featuredEvent.title}</h4>
              <p className="featured-event-card__meta">
                {featuredEvent.venue} &nbsp;•&nbsp; 🕒 {featuredEvent.time}
              </p>
            </div>

            <div className="featured-event-card__thumb">
              <img src={eventAiImg} alt="Tech Talk AI futuristic laptop graphic" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutAndEvents;
