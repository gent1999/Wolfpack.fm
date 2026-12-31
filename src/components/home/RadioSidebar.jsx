import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Music2 } from 'lucide-react';
import SpotifyPlaylistEmbed from '../radio/SpotifyPlaylistEmbed.jsx';
import { spotifyTrackUrl, useSpotifyArtwork } from '../../utils/spotify.js';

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

function TrackRow({ track }) {
  const art = useSpotifyArtwork(track.spotifyTrackId);
  const inner = (
    <>
      <span className="wp-track__art">
        {art ? <img src={art} alt="" loading="lazy" /> : <Music2 size={16} strokeWidth={1.75} aria-hidden="true" />}
      </span>
      <span className="wp-track__text">
        <span className="wp-track__title">{track.title}</span>
        <span className="wp-track__artist">{track.artist}</span>
      </span>
    </>
  );
  return (
    <li>
      {track.spotifyTrackId ? (
        <a
          className="wp-track"
          href={spotifyTrackUrl(track.spotifyTrackId)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${track.title} by ${track.artist} on Spotify`}
        >
          {inner}
        </a>
      ) : (
        <div className="wp-track">{inner}</div>
      )}
    </li>
  );
}

// Playlist embed, View Radio, then the first four Radio Tracks in their
// admin-panel order (the API sorts by position).
function RadioSidebar({ tracks }) {
  const ref = useRef(null);
  useStickyTop(ref);
  return (
    <aside className="wp-side" ref={ref} aria-label="Wolfpack Radio" data-testid="radio-sidebar">
      <h2 className="wp-side__title">
        Wolfpack <span>Radio</span>
      </h2>

      <SpotifyPlaylistEmbed
        className="wp-embed"
        playlistId={PLAYLIST_ID}
        title="Wolfpack Radio playlist on Spotify"
        height={352}
        theme="0"
      />

      <Link to="/radio" className="wp-side__radio" data-testid="view-radio">
        View Radio <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
      </Link>

      {tracks.length > 0 && (
        <div className="wp-side__rotation">
          <div className="wp-side__subhead">
            <h3>In Rotation</h3>
            <span aria-hidden="true" />
          </div>
          <ol className="wp-tracks" data-testid="rotation">
            {tracks.map((track) => (
              <TrackRow key={track.id} track={track} />
            ))}
          </ol>
        </div>
      )}

      <Link to="/submit" className="wp-side__submit" data-testid="submit-music">
        Submit Your Music <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" />
      </Link>
    </aside>
  );
}

export default RadioSidebar;
