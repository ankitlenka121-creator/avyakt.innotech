import { useState, useEffect } from 'react';
import { UPCOMING_EVENTS } from '../data/clubData';

function ModalBackdrop({ onClose, title, eyebrow, children }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__grab" aria-hidden="true" />
        <div className="modal-panel__header">
          <div>
            <span className="modal-panel__eyebrow">{eyebrow}</span>
            <h3 className="modal-panel__title">{title}</h3>
          </div>
          <button type="button" className="modal-panel__close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <div className="modal-panel__body">{children}</div>
      </div>
    </div>
  );
}

export function JoinModal({ onClose, domains }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    year: '2nd Year',
    domain: domains[0]?.title || 'Web Development',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalBackdrop onClose={onClose} eyebrow="MEMBERSHIP // 2025-26" title="JOIN INNOTECH NEXUS">
      {submitted ? (
        <div className="modal-success">
          <div className="modal-success__badge">APPLICATION RECEIVED</div>
          <h4>Welcome to the Collective, {formData.name || 'Innovator'}!</h4>
          <p>
            Your interest in <strong>{formData.domain}</strong> has been logged. Our domain leads
            will reach out via <strong>{formData.email}</strong> before the next orientation session.
          </p>
          <button type="button" className="btn-orange" onClick={onClose}>
            Done →
          </button>
        </div>
      ) : (
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-form__grid">
            <label className="modal-field">
              <span>Full Name</span>
              <input
                type="text"
                required
                placeholder="e.g. Aarav Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>
            <label className="modal-field">
              <span>College Email</span>
              <input
                type="email"
                required
                placeholder="aarav@college.edu"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>
            <label className="modal-field">
              <span>Year of Study</span>
              <select
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </label>
            <label className="modal-field">
              <span>Primary Domain</span>
              <select
                value={formData.domain}
                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
              >
                {domains.map((d) => (
                  <option key={d.id} value={d.title}>
                    {d.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="modal-field">
            <span>What do you want to build with us?</span>
            <textarea
              rows="3"
              placeholder="Tell us about a project idea, skill you want to learn, or curiosity..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            />
          </label>
          <div className="modal-form__actions">
            <button type="button" className="btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-orange">
              Submit Application →
            </button>
          </div>
        </form>
      )}
    </ModalBackdrop>
  );
}

export function IntroModal({ onClose, onJoin }) {
  return (
    <ModalBackdrop onClose={onClose} eyebrow="MANIFESTO // 01" title="WELCOME TO INNOTECH NEXUS">
      <div className="intro-modal">
        <div className="intro-modal__terminal">
          <div className="intro-modal__terminal-bar">
            <span />
            <span />
            <span />
            <code>nexus-intro.sh — CSE Department</code>
          </div>
          <div className="intro-modal__terminal-body">
            <p><span className="text-orange">$</span> whoami → <strong>Innotech Nexus</strong></p>
            <p><span className="text-orange">$</span> mission → Innovate. Build. Collaborate.</p>
            <p><span className="text-orange">$</span> tracks → Web Dev | AI/ML | UI/UX | Competitive Programming</p>
            <p><span className="text-orange">$</span> status → 200+ Builders • 15+ Workshops • 10+ Shipped Projects</p>
          </div>
        </div>
        <p className="intro-modal__copy">
          Born inside the CSE Department, Innotech Nexus bridges classroom theory and real-world
          engineering. Every week we run hands-on build labs, peer code reviews, design critiques, and
          campus hackathons.
        </p>
        <div className="modal-form__actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn-orange"
            onClick={() => {
              onClose();
              onJoin();
            }}
          >
            Join the Club →
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function DomainModal({ domain, onClose, onJoin }) {
  if (!domain) return null;

  return (
    <ModalBackdrop onClose={onClose} eyebrow="TECHNICAL DOMAIN" title={domain.title.toUpperCase()}>
      <div className="domain-modal">
        <p className="domain-modal__tagline">{domain.subtitle}</p>
        <p className="domain-modal__desc">{domain.description}</p>
        <div className="domain-modal__meta">
          <div>
            <span className="domain-modal__label">CORE STACK</span>
            <div className="domain-modal__chips">
              {domain.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="domain-modal__schedule">
            <span className="domain-modal__label">WEEKLY BUILD SESSION</span>
            <p>{domain.schedule}</p>
          </div>
        </div>
        <div className="modal-form__actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Back
          </button>
          <button
            type="button"
            className="btn-orange"
            onClick={() => {
              onClose();
              onJoin();
            }}
          >
            Join This Domain →
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function EventsModal({ onClose }) {
  const [rsvped, setRsvped] = useState({});

  return (
    <ModalBackdrop onClose={onClose} eyebrow="CALENDAR // 2025" title="UPCOMING EVENTS">
      <div className="events-modal-list">
        {UPCOMING_EVENTS.map((ev) => (
          <div key={ev.id} className="events-modal-item">
            <div className="event-date-box">
              <span className="event-date-box__day">{ev.day}</span>
              <span className="event-date-box__month">{ev.month}</span>
            </div>
            <div className="events-modal-item__info">
              <span className="events-modal-item__tag">{ev.tag}</span>
              <h4>{ev.title}</h4>
              <p className="events-modal-item__meta">
                {ev.venue} • {ev.time}
              </p>
              <p className="events-modal-item__summary">{ev.summary}</p>
            </div>
            <button
              type="button"
              className={rsvped[ev.id] ? 'btn-outline btn-sm' : 'btn-orange btn-sm'}
              onClick={() => setRsvped({ ...rsvped, [ev.id]: !rsvped[ev.id] })}
            >
              {rsvped[ev.id] ? 'Registered ✓' : 'RSVP →'}
            </button>
          </div>
        ))}
      </div>
    </ModalBackdrop>
  );
}

export function AboutModal({ onClose, onJoin }) {
  return (
    <ModalBackdrop onClose={onClose} eyebrow="OUR STORY" title="A CLUB FOR INNOVATORS">
      <div className="intro-modal">
        <p className="intro-modal__copy">
          <strong>Innotech Nexus</strong> is the official student-run technology collective of the
          Computer Science & Engineering Department. We exist to give curious students a launchpad to
          experiment, ship open-source projects, win national hackathons, and learn directly from
          industry mentors and senior builders.
        </p>
        <div className="about-highlights">
          <div className="about-highlight-box">
            <strong>01 // PEER-TO-PEER LABS</strong>
            <p>Weekly hands-on workshops led by student practitioners across four core technical tracks.</p>
          </div>
          <div className="about-highlight-box">
            <strong>02 // SHIP REAL PRODUCTS</strong>
            <p>Campus tools, AI research prototypes, and full-stack platforms built collaboratively.</p>
          </div>
        </div>
        <div className="modal-form__actions">
          <button type="button" className="btn-outline" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn-orange"
            onClick={() => {
              onClose();
              onJoin();
            }}
          >
            Become a Member →
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
