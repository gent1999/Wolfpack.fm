import { Link } from 'react-router-dom';
import { ArrowRight, Music2 } from 'lucide-react';
import SpotifyPlaylistEmbed from '../radio/SpotifyPlaylistEmbed.jsx';
import { spotifyTrackUrl, useSpotifyArtwork } from '../../utils/spotify.js';

const PLAYLIST_ID = '5BU7iuKWstCxQQ5C45Zg8Y';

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

// Playlist + the first four Radio Tracks in their admin-panel order (the API
// sorts by position), so changes in /admin/radio-tracks show up here.
function RadioSidebar({ tracks }) {
  return (
    <aside className="wp-radio" aria-label="Wolfpack Radio" data-testid="radio-sidebar">
      <h2 className="wp-radio__title">
        Wolfpack <span>Radio</span>
      </h2>

      <SpotifyPlaylistEmbed
        className="wp-embed"
        playlistId={PLAYLIST_ID}
        title="Wolfpack Radio playlist on Spotify"
        height={152}
        theme="0"
      />

      <Link to="/radio" className="wp-btn wp-btn--primary wp-btn--block" data-testid="view-radio">
        View Radio <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
      </Link>

      {tracks.length > 0 && (
        <div className="wp-radio__rotation">
          <h3 className="wp-radio__sub">In Rotation</h3>
          <ol className="wp-tracks" data-testid="rotation">
            {tracks.map((track) => (
              <TrackRow key={track.id} track={track} />
            ))}
          </ol>
        </div>
      )}

      <Link to="/submit" className="wp-btn wp-btn--ghost wp-btn--block" data-testid="submit-music">
        Submit Your Music
      </Link>
    </aside>
  );
}

export default RadioSidebar;
