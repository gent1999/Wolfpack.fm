import { useEffect, useRef } from 'react';
import wolfPic5 from '../../assets/wolf_pic5.jpg';
import { prefersReducedMotion } from '../../utils/motion.js';

// Background-only parallax: the wolf photo drifts a little with page scroll
// (and, on mouse devices, a few pixels toward the pointer). The logo and type
// never move. One transform per animation frame, nothing under reduced motion.
function useBannerParallax(sectionRef, bgRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg || prefersReducedMotion()) return undefined;
    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      const h = section.offsetHeight || 1;
      const scroll = Math.min(window.scrollY, h);
      bg.style.transform = `translate3d(${(px * 10).toFixed(2)}px, ${(scroll * 0.22 + py * 6).toFixed(2)}px, 0) scale(1.08)`;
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
      bg.style.transform = '';
    };
  }, [sectionRef, bgRef]);
}

function WolfpackBanner() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  useBannerParallax(sectionRef, bgRef);
  return (
    <section className="wp-banner" ref={sectionRef} aria-label="Wolfpack.fm">
      <div className="wp-banner__photo" aria-hidden="true">
        <div className="wp-banner__bg" ref={bgRef} style={{ '--banner-image': `url(${wolfPic5})` }} />
      </div>
      {/* two soft fog banks drifting on long, out-of-step loops */}
      <div className="wp-fog wp-fog--a" aria-hidden="true" />
      <div className="wp-fog wp-fog--b" aria-hidden="true" />
      <div className="wp-banner__shade" aria-hidden="true" />
      <div className="site-container wp-banner__inner">
        <img src="/wolf_favicon.png" alt="" className="wp-banner__logo" width="64" height="64" />
        <div>
          <h1 className="wp-banner__title">Wolfpack.fm</h1>
          <p className="wp-banner__tagline">Underground Radio &amp; Music Publication</p>
        </div>
      </div>
    </section>
  );
}

export default WolfpackBanner;
