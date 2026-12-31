import { useEffect, useRef } from 'react';
import wolfPic5 from '../../assets/wolf_pic5.jpg';
import forestPic1 from '../../assets/forest_pic1.jpg';
import { prefersReducedMotion } from '../../utils/motion.js';

// Static frequency bars on the right side of the banner (deterministic heights).
const BARS = Array.from({ length: 46 }, (_, i) => {
  const v = 0.45 * Math.abs(Math.sin(i * 0.55 + 0.4)) + 0.35 * Math.abs(Math.sin(i * 0.19 + 1.1)) + 0.2 * Math.abs(Math.sin(i * 1.9));
  return 0.12 + 0.82 * v;
});

function FrequencyBars() {
  return (
    <svg className="wp-banner__bars" viewBox="0 0 460 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wp-bar-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a6bff" />
          <stop offset="1" stopColor="#1240c8" />
        </linearGradient>
      </defs>
      {BARS.map((h, i) => (
        <rect key={i} x={i * 10 + 3} y={100 - h * 100} width="4.2" height={h * 100} fill="url(#wp-bar-fill)" />
      ))}
    </svg>
  );
}

// Light parallax on the photo layer only (scroll, plus a few px toward the
// pointer on mouse devices). Logo and type never move. Off under reduced motion.
function useBannerParallax(sectionRef, photoRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section || !photo || prefersReducedMotion()) return undefined;
    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, r.top / (window.innerHeight || 1)));
      photo.style.transform = `translate3d(${(px * 6).toFixed(2)}px, ${(-progress * 10 + py * 3).toFixed(2)}px, 0) scale(1.06)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      queue();
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      queue();
    };
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    window.addEventListener('scroll', queue, { passive: true });
    if (fine) {
      section.addEventListener('mousemove', onMove);
      section.addEventListener('mouseleave', onLeave);
    }
    apply();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
      photo.style.transform = '';
    };
  }, [sectionRef, photoRef]);
}

function WolfpackBanner() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  useBannerParallax(sectionRef, photoRef);
  return (
    <div className="site-container wp-banner-wrap">
      <section className="wp-banner" ref={sectionRef} aria-label="Wolfpack.fm">
        <div className="wp-banner__art" aria-hidden="true">
          <div
            className="wp-banner__photo"
            ref={photoRef}
            style={{ '--wp-forest': `url(${forestPic1})`, '--wp-wolf': `url(${wolfPic5})` }}
          >
            <div className="wp-banner__wolf" />
          </div>
          <FrequencyBars />
        </div>
        <div className="wp-banner__brand">
          <img src="/wolf_favicon.png" alt="" className="wp-banner__logo" width="72" height="72" />
          <span className="wp-banner__divider" aria-hidden="true" />
          <div className="wp-banner__text">
            <h1 className="wp-banner__title">Wolfpack.fm</h1>
            <p className="wp-banner__tagline">Underground Radio &amp; Music Publication</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WolfpackBanner;
