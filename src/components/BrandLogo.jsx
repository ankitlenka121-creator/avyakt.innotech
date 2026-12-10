import markLight from '../assets/innotech-mark-light.jpg';
import markDark from '../assets/innotech-mark-dark.jpg';

function BrandLogo({ variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <a
      href="#home"
      className={`brand-logo ${isDark ? 'brand-logo--dark' : ''}`}
      aria-label="Innotech Nexus Home"
    >
      <div className="brand-logo__emblem-wrap">
        <img
          src={isDark ? markDark : markLight}
          alt="Innotech Club official emblem"
          className="brand-logo__emblem"
        />
      </div>
      <div className="brand-logo__text">
        <span className="brand-logo__title">INNOTECH</span>
        <span className="brand-logo__subtitle">NEXUS</span>
      </div>
    </a>
  );
}

export default BrandLogo;
