import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Headphones, Trophy } from 'lucide-react';
import SpotifyPlaylistEmbed from '../radio/SpotifyPlaylistEmbed.jsx';

const PLAYLIST_ID = '5BU7iuKWstCxQQ5C45Zg8Y';
const STICKY_GAP = 16;

// Sticky offset that works for any sidebar height: 16px from the top when the
// panel fits the window, otherwise negative so the panel scrolls until its
// bottom is in view and then holds (nothing is ever unreachable).
function useStickyTop(ref) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => {
      const top = Math.min(STICKY_GAP, window.innerHeight - el.offsetHeight - STICKY_GAP);
      el.style.setProperty('--wp-sticky-top', `${top}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [ref]);
}

function RadioSidebar() {
  const ref = useRef(null);
  useStickyTop(ref);
  return (
    <aside className="wp-side" ref={ref} aria-label="Wolfpack Radio" data-testid="radio-sidebar">
      <div className="wp-radio">
        <h2 className="wp-radio__title">
          Wolfpack <span>Radio</span>
        </h2>
        <SpotifyPlaylistEmbed
          className="wp-embed"
          playlistId={PLAYLIST_ID}
          title="Wolfpack Radio playlist on Spotify"
          height={352}
          theme="0"
        />
        <Link to="/radio" className="wp-btn wp-btn--primary wp-btn--block" data-testid="view-radio">
          View Radio <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      </div>

      {/* Promo only: the listening room itself is not built yet. */}
      <section className="wp-den" aria-label="The Den" data-testid="the-den">
        <div className="wp-den__art" aria-hidden="true">
          <Headphones className="wp-den__icon" size={64} strokeWidth={1.1} />
        </div>
        <div className="wp-den__body">
          <span className="wp-den__soon">Coming Soon</span>
          <h3 className="wp-den__title">The Den</h3>
          <p className="wp-den__copy">
            Wolfpack.fm&apos;s community listening room. Discover music together, chat and react to songs.
          </p>
        </div>
      </section>

      {/* Placeholder until community voting exists: no rankings, no votes. */}
      <section className="wp-picks" aria-label="Pack's Picks" data-testid="packs-picks">
        <Trophy className="wp-picks__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
        <div>
          <h3 className="wp-picks__title">Pack&apos;s Picks</h3>
          <p className="wp-picks__copy">Community-voted rankings. Voting opens soon.</p>
        </div>
      </section>

      <Link to="/submit" className="wp-btn wp-btn--ghost wp-btn--block" data-testid="submit-music">
        Submit Your Music
      </Link>
    </aside>
  );
}

export default RadioSidebar;
