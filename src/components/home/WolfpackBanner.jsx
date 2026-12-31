import wolfPic5 from '../../assets/wolf_pic5.jpg';

// Deterministic waveform (no randomness, so it never shifts between renders).
const BARS = Array.from({ length: 140 }, (_, i) => {
  const v =
    0.5 * Math.abs(Math.sin(i * 0.37)) + 0.3 * Math.abs(Math.sin(i * 0.11 + 1.3)) + 0.2 * Math.abs(Math.sin(i * 1.7));
  return 0.12 + 0.88 * v;
});

function Waveform() {
  return (
    <svg className="wp-banner__wave" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true">
      {BARS.map((h, i) => (
        <rect key={i} x={i * 5 + 1} y={30 - h * 28} width="2.4" height={h * 56} />
      ))}
    </svg>
  );
}

function WolfpackBanner() {
  return (
    <section className="wp-banner" aria-label="Wolfpack.fm">
      <div className="wp-banner__bg" style={{ '--banner-image': `url(${wolfPic5})` }} aria-hidden="true" />
      <Waveform />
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
