import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mic2, Music2 } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';

// Cover art for the starred track comes from Spotify's public oEmbed endpoint
// (radio tracks have no image field). If that fails, fall back to the roster
// artist's photo when the track belongs to a Wolfpack artist, else an icon.
function useSpotifyArtwork(trackId) {
  const [art, setArt] = useState(null);
  useEffect(() => {
    if (!trackId) return undefined;
    let alive = true;
    const url = `https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/track/${trackId}`)}`;
    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => alive && setArt(data?.thumbnail_url || null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [trackId]);
  return trackId ? art : null;
}

function matchRosterArtist(trackArtist, artists) {
  if (!trackArtist) return null;
  const names = trackArtist
    .split(/,|&|\bfeat\.?|\bft\.?|\bx\b/i)
    .map((n) => n.trim().toLowerCase())
    .filter(Boolean);
  return artists.find((a) => names.includes((a.name || '').trim().toLowerCase())) || null;
}

function FeaturedArtist({ track, artists }) {
  const artwork = useSpotifyArtwork(track?.spotifyTrackId);
  const roster = artists.filter((a) => a.slug).slice(0, 4);
  if (!track && roster.length === 0) return null;

  const rosterMatch = track ? matchRosterArtist(track.artist, artists) : null;
  const image = artwork || rosterMatch?.imageUrl || null;
  const spotifyHref = track?.spotifyTrackId ? `https://open.spotify.com/track/${track.spotifyTrackId}` : null;

  return (
    <section className="wp-sec" aria-label="Featured Artist">
      <div className="site-container">
        <SectionHeader index="03" eyebrow="Starred on Wolfpack Radio" title="Featured Artist" />
        <div className={track && roster.length ? 'wp-spotlight' : 'wp-spotlight wp-spotlight--single'}>
          {track && (
            <article className="wp-artist" data-testid="featured-artist">
              <div className="wp-artist__art">
                {image ? (
                  <img src={image} alt={`${track.title} cover art`} className="wp-artist__img" />
                ) : (
                  <div className="wp-artist__fallback" aria-hidden="true">
                    <Music2 size={40} strokeWidth={1.5} />
                  </div>
                )}
              </div>
              <div className="wp-artist__body">
                <span className="wp-tag">Featured Artist</span>
                <h3 className="wp-artist__name">{track.artist}</h3>
                <p className="wp-artist__track">&ldquo;{track.title}&rdquo;</p>
                {track.blurb && <p className="wp-artist__blurb">{track.blurb}</p>}
                <div className="wp-artist__actions">
                  {spotifyHref && (
                    <a className="wp-btn wp-btn--primary" href={spotifyHref} target="_blank" rel="noopener noreferrer">
                      Listen on Spotify <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
                    </a>
                  )}
                  {rosterMatch && (
                    <Link className="wp-btn wp-btn--ghost" to={`/artists/${rosterMatch.slug}`}>
                      Artist Profile
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )}

          {roster.length > 0 && (
            <aside className="wp-roster" aria-label="The Wolfpack">
              <div className="wp-roster__head">
                <span className="wp-eyebrow">The Wolfpack</span>
                <Link to="/artists" className="wp-roster__all">
                  All Artists <ArrowRight size={13} strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </div>
              <ul className="wp-roster__list">
                {roster.map((artist) => (
                  <li key={artist.id}>
                    <Link to={`/artists/${artist.slug}`} className="wp-roster__item">
                      <span className="wp-roster__thumb">
                        {artist.imageUrl ? (
                          <img src={artist.imageUrl} alt="" loading="lazy" />
                        ) : (
                          <Mic2 size={18} strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </span>
                      <span className="wp-roster__name">{artist.name}</span>
                      <ArrowRight size={14} strokeWidth={2} className="wp-roster__arrow" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturedArtist;
