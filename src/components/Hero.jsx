import heroStatue from '../assets/hero-statue.jpg';

function Hero({ onOpenIntro }) {
  return (
    <section className="hero" id="home">
      {/* Subtle architectural blueprint overlay & geometric ornaments */}
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__dots" aria-hidden="true" />
      <svg className="hero__sparkle" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 0L18.8 13.2L32 16L18.8 18.8L16 32L13.2 18.8L0 16L13.2 13.2L16 0Z"
          fill="#0E0F11"
        />
      </svg>

      {/* Left vertical rotated department rail */}
      <div className="hero__left-rail" aria-hidden="true">
        <span>CSE DEPARTMENT</span>
        <span className="hero__left-rail-line" />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            THE STUDENT TECHNOLOGY COLLECTIVE
          </p>

          <h1 className="hero__title">
            <span className="hero__title-dark">INNOTECH</span>
            <span className="hero__title-orange">NEXUS</span>
          </h1>

          <p className="hero__tagline">Innovate. Build. Collaborate.</p>

          <p className="hero__description">
            Where ideas meet technology, and students turn curiosity into creation.
            Pioneering tomorrow&apos;s tech today under <strong>AVYAKT 5.0</strong> at GIET University.
          </p>

          <div className="hero__cta-row">
            <a href="#domains" className="btn-orange hero__btn-primary">
              Explore Domains <span aria-hidden="true">→</span>
            </a>
            <button type="button" className="btn-outline hero__btn-secondary" onClick={onOpenIntro}>
              <span className="play-circle" aria-hidden="true">
                ▶
              </span>
              Watch Intro
            </button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__orange-wedge" aria-hidden="true" />
          <div className="hero__orange-slash" aria-hidden="true" />
          <div className="hero__image-wrap">
            <img
              src={heroStatue}
              alt="Classical sculpture with glowing futuristic orange visor representing Innotech Nexus"
              className="hero__image"
            />
          </div>
          <div className="hero__right-rail">
            <span className="hero__right-rail-bar" aria-hidden="true" />
            <div className="hero__right-rail-words">
              <span>DREAM</span>
              <span>CODE</span>
              <span>INNOVATE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
