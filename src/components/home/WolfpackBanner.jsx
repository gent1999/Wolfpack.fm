import { useEffect, useRef } from 'react';
import wolfPic5 from '../../assets/wolf_pic5.jpg';
import forestPic1 from '../../assets/forest_pic1.jpg';
import { prefersReducedMotion } from '../../utils/motion.js';

// Equalizer bars on the right side of the banner. Each bar has its own
// peak height, tempo and phase (deterministic, so no layout shift between
// renders) and bounces with a GPU-only scaleY animation; they hold still
// under reduced motion.
const BARS = Array.from({ length: 44 }, (_, i) => {
  const wave = 0.5 * Math.abs(Math.sin(i * 0.55 + 0.4)) + 0.3 * Math.abs(Math.sin(i * 0.19 + 1.1)) + 0.2 * Math.abs(Math.sin(i * 1.9));
  return {
    peak: 0.35 + 0.65 * wave,
    dur: 0.62 + ((i * 37) % 11) * 0.07,
    delay: -((i * 53) % 17) * 0.09,
    variant: 'abc'[(i * 7) % 3],
  };
});

function FrequencyBars() {
  return (
    <div className="wp-banner__bars" aria-hidden="true">
      {BARS.map((bar, i) => (
        <span
          key={i}
          className={`wp-eq wp-eq--${bar.variant}`}
          style={{ height: `${(bar.peak * 100).toFixed(1)}%`, animationDuration: `${bar.dur.toFixed(2)}s`, animationDelay: `${bar.delay.toFixed(2)}s` }}
        />
      ))}
    </div>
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
