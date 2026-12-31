import { ArrowRight, Music2 } from 'lucide-react';
import { spotifyTrackUrl, useSpotifyArtwork } from '../../utils/spotify.js';

// Track of the Day. Today the pick is the starred Radio Track (admin panel).
// When community voting ships, pass the winning track and source="community";
// the component only needs a { title, artist, spotifyTrackId, blurb } object.
function TrackOfTheDay({ track, source = 'starred' }) {
  const art = useSpotifyArtwork(track?.spotifyTrackId);
  if (!track) return null;
  return (
    <section className="wp-totd" aria-label="Track of the Day" data-testid="track-of-the-day" data-source={source}>
      <div className="wp-totd__art">
        {art ? <img src={art} alt={`${track.title} cover art`} /> : <Music2 size={26} strokeWidth={1.5} aria-hidden="true" />}
      </div>
      <div className="wp-totd__body">
        <span className="wp-totd__label">Track of the Day</span>
        <h3 className="wp-totd__title">
          {track.title} <span>{track.artist}</span>
        </h3>
        {track.blurb && <p className="wp-totd__blurb">{track.blurb}</p>}
      </div>
      {track.spotifyTrackId && (
        <a className="wp-btn wp-btn--primary wp-totd__cta" href={spotifyTrackUrl(track.spotifyTrackId)} target="_blank" rel="noopener noreferrer">
          Listen on Spotify <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
        </a>
      )}
    </section>
  );
}

export default TrackOfTheDay;
