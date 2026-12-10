import { useState } from 'react';
import { CLUB_INFO, REPO_CLUB_PHOTOS } from '../data/clubData';

function MomentsAndContact({ onOpenJoin }) {
  const [filter, setFilter] = useState('ALL');
  const [contactSent, setContactSent] = useState(false);
  const [message, setMessage] = useState({ name: '', email: '', query: '' });

  const filteredPhotos =
    filter === 'ALL'
      ? REPO_CLUB_PHOTOS
      : REPO_CLUB_PHOTOS.filter((item) =>
          filter === 'RECRUITMENT'
            ? ['INTERVIEWS', 'RECRUITMENT', 'INDUCTION'].includes(item.tag)
            : ['SEMINAR HALL', 'AI / ML TRACK', 'COMMUNITY'].includes(item.tag)
        );

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
  };

  return (
    <>
      <section className="moments" id="recruitment">
        <div className="moments__inner">
          <div className="moments__header">
            <div>
              <p className="about-eyebrow">
                <span className="eyebrow-dash" aria-hidden="true" />
                INNOTECH RECRUITMENT 2026 // ARCHIVE
              </p>
              <h2 className="moments__title">
                CLUB <span className="text-orange">MOMENTS</span> &amp; SESSIONS
              </h2>
            </div>

            <div className="moments__filters" role="tablist" aria-label="Filter club photos">
              {['ALL', 'RECRUITMENT', 'SEMINAR'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={`filter-pill ${filter === tab ? 'filter-pill--active' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab === 'ALL' ? 'All Photos' : tab === 'RECRUITMENT' ? 'Recruitment 2026' : 'Seminar & AI Quiz'}
                </button>
              ))}
            </div>
          </div>

          <div className="moments__grid">
            {filteredPhotos.map((item) => (
              <article key={item.id} className="moment-card">
                <div className="moment-card__media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="moment-card__tag">{item.tag}</span>
                </div>
                <div className="moment-card__body">
                  <h3>{item.title}</h3>
                  <p className="moment-card__meta">{item.meta}</p>
                  <p className="moment-card__caption">{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="contact-band__inner">
          <div className="contact-band__info">
            <p className="about-eyebrow">
              <span className="eyebrow-dash" aria-hidden="true" />
              CONNECT WITH US
            </p>
            <h2 className="contact-band__title">
              BUILDING THE <span className="text-orange">NEXT</span> WAVE
            </h2>
            <p className="contact-band__desc">
              {CLUB_INFO.officialClub} operates under {CLUB_INFO.eventSeries}, {CLUB_INFO.department}.
              Drop by the Administrative Block seminar sessions or reach out to collaborate on workshops,
              hackathons, and student projects.
            </p>

            <div className="contact-details">
              <div className="contact-detail-box">
                <span className="contact-detail-box__label">DEPARTMENT &amp; SERIES</span>
                <strong>{CLUB_INFO.department} • {CLUB_INFO.eventSeries}</strong>
              </div>
              <div className="contact-detail-box">
                <span className="contact-detail-box__label">CAMPUS VENUE</span>
                <strong>{CLUB_INFO.address}</strong>
              </div>
              <div className="contact-detail-box">
                <span className="contact-detail-box__label">CLUB MOTTO</span>
                <strong>{CLUB_INFO.tagline}</strong>
              </div>
            </div>

            <button type="button" className="btn-orange" onClick={onOpenJoin}>
              Apply for Membership →
            </button>
          </div>

          <div className="contact-band__form-card">
            <h3>SEND A MESSAGE</h3>
            {contactSent ? (
              <div className="modal-success">
                <div className="modal-success__badge">MESSAGE SENT</div>
                <h4>Thanks, {message.name || 'Builder'}!</h4>
                <p>
                  Your note has been queued for the Innotech Nexus student coordinators at CSE Dept.
                </p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setContactSent(false);
                    setMessage({ name: '', email: '', query: '' });
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label className="modal-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={message.name}
                    onChange={(e) => setMessage({ ...message, name: e.target.value })}
                  />
                </label>
                <label className="modal-field">
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    placeholder="you@giet.edu"
                    value={message.email}
                    onChange={(e) => setMessage({ ...message, email: e.target.value })}
                  />
                </label>
                <label className="modal-field">
                  <span>Message / Collaboration Idea</span>
                  <textarea
                    rows="3"
                    required
                    placeholder="Ask about domains, workshops, or UI Pirates..."
                    value={message.query}
                    onChange={(e) => setMessage({ ...message, query: e.target.value })}
                  />
                </label>
                <button type="submit" className="btn-orange">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default MomentsAndContact;
