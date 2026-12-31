import './SpotifyPlaylistEmbed.css';

// `theme` is optional: leave it unset for Spotify's default artwork-coloured
// embed (Radio page), or pass "0" for the flat dark embed (homepage).
function SpotifyPlaylistEmbed({ playlistId, title = 'Spotify playlist', height = 352, theme, className }) {
  const query = theme === undefined ? 'utm_source=generator' : `utm_source=generator&theme=${theme}`;
  return (
    <div className={className ? `spotify-playlist-embed ${className}` : 'spotify-playlist-embed'}>
      <iframe
        className="spotify-playlist-embed__frame"
        src={`https://open.spotify.com/embed/playlist/${playlistId}?${query}`}
        title={title}
        width="100%"
        height={height}
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  );
}

export default SpotifyPlaylistEmbed;
