import SpotifyTrackEmbed from '../radio/SpotifyTrackEmbed.jsx';
import SectionHeader from './SectionHeader.jsx';

// The first four Radio Tracks in their admin-panel order (the API sorts by
// position), so reordering in /admin/radio-tracks changes this list too.
function InRotation({ tracks }) {
  if (tracks.length === 0) return null;
  return (
    <section className="wp-sec wp-sec--band" aria-label="In Rotation">
      <div className="site-container">
        <SectionHeader index="02" eyebrow="Wolfpack Radio" title="In Rotation" action={{ to: '/radio', label: 'View Full Rotation' }} />
        <div className="wp-rotation" data-testid="rotation">
          {tracks.map((track, index) => (
            <div key={track.id} className="wp-rotation__item">
              <SpotifyTrackEmbed
                number={String(index + 1).padStart(2, '0')}
                title={track.title}
                artist={track.artist}
                spotifyTrackId={track.spotifyTrackId}
                theme="0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InRotation;
