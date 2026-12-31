// Cover art for Spotify tracks via Spotify's public oEmbed endpoint (radio
// tracks have no image field). Cached per track so the rotation list and the
// Featured Artist card never fetch the same artwork twice.
import { useEffect, useState } from 'react';

const cache = new Map();

export function spotifyTrackUrl(trackId) {
  return `https://open.spotify.com/track/${trackId}`;
}

function loadArtwork(trackId) {
  if (!cache.has(trackId)) {
    const url = `https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyTrackUrl(trackId))}`;
    cache.set(
      trackId,
      fetch(url)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => data?.thumbnail_url || null)
        .catch(() => null),
    );
  }
  return cache.get(trackId);
}

export function useSpotifyArtwork(trackId) {
  const [art, setArt] = useState({ id: null, url: null });
  useEffect(() => {
    if (!trackId) return undefined;
    let alive = true;
    loadArtwork(trackId).then((url) => alive && setArt({ id: trackId, url }));
    return () => {
      alive = false;
    };
  }, [trackId]);
  return art.id === trackId ? art.url : null;
}
