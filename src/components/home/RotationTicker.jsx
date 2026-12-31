import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Music2 } from 'lucide-react';
import { spotifyTrackUrl, useSpotifyArtwork } from '../../utils/spotify.js';
import { prefersReducedMotion } from '../../utils/motion.js';

const SPEED = 0.035; // px per ms (~35px/s)

function TickerItem({ track, hidden }) {
  const art = useSpotifyArtwork(track.spotifyTrackId);
  const body = (
    <>
      <span className="wp-tick__art">
        {art ? <img src={art} alt="" loading="lazy" /> : <Music2 size={14} strokeWidth={1.75} aria-hidden="true" />}
      </span>
      <span className="wp-tick__text">
        <span className="wp-tick__title">{track.title}</span>
        <span className="wp-tick__artist">{track.artist}</span>
      </span>
    </>
  );
  return track.spotifyTrackId ? (
    <a
      className="wp-tick"
      href={spotifyTrackUrl(track.spotifyTrackId)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `${track.title} by ${track.artist} on Spotify`}
    >
      {body}
    </a>
  ) : (
    <span className="wp-tick">{body}</span>
  );
}

// Every Radio Track in admin order, scrolling sideways forever. It is a real
// overflow-x scroller (so touch / trackpad scrolling works); requestAnimationFrame
// just nudges scrollLeft along and wraps by one set width. Pauses on hover,
// keyboard focus and touch; stays still under prefers-reduced-motion.
function RotationTicker({ tracks }) {
  const scrollerRef = useRef(null);
  const setRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef(null);
  const [copies, setCopies] = useState(2);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const set = setRef.current;
    if (!scroller || !set) return undefined;
    const measure = () => {
      const w = set.offsetWidth || 1;
      setCopies(Math.max(2, Math.ceil(scroller.clientWidth / w) + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(scroller);
    ro.observe(set);
    return () => ro.disconnect();
  }, [tracks.length]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || tracks.length === 0 || prefersReducedMotion()) return undefined;
    let raf;
    let last = null;
    let pos = scroller.scrollLeft;
    const step = (t) => {
      const setW = setRef.current?.offsetWidth || 0;
      if (last !== null && !pausedRef.current && setW > 0) {
        // the visitor scrolled by hand: carry on from where they left it
        if (Math.abs(scroller.scrollLeft - pos) > 2) pos = scroller.scrollLeft;
        pos += Math.min(t - last, 64) * SPEED;
        if (pos >= setW) pos -= setW;
        scroller.scrollLeft = pos;
      }
      last = t;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [tracks.length]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  if (tracks.length === 0) return null;

  const pause = () => {
    clearTimeout(resumeTimer.current);
    pausedRef.current = true;
  };
  const resume = (delay = 0) => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  return (
    <section className="wp-ticker" aria-label="In Rotation on Wolfpack Radio" data-testid="ticker">
      <span className="wp-ticker__label">In Rotation</span>
      <div
        className="wp-ticker__scroller"
        ref={scrollerRef}
        onMouseEnter={pause}
        onMouseLeave={() => resume()}
        onFocus={pause}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && resume()}
        onTouchStart={pause}
        onTouchEnd={() => resume(2500)}
      >
        <div className="wp-ticker__rail">
          {Array.from({ length: copies }, (_, c) => (
            <div key={c} className="wp-ticker__set" ref={c === 0 ? setRef : undefined} aria-hidden={c > 0 || undefined}>
              {tracks.map((track) => (
                <TickerItem key={track.id} track={track} hidden={c > 0} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RotationTicker;
