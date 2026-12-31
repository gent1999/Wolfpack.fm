import { useEffect, useState } from 'react';
import WolfpackBanner from '../components/home/WolfpackBanner.jsx';
import RotationTicker from '../components/home/RotationTicker.jsx';
import StoryCarousel from '../components/home/StoryCarousel.jsx';
import TrackOfTheDay from '../components/home/TrackOfTheDay.jsx';
import LatestStories from '../components/home/LatestStories.jsx';
import RadioSidebar from '../components/home/RadioSidebar.jsx';
import FeaturedArtist from '../components/home/FeaturedArtist.jsx';
// Kept in the bundle on purpose: /artists still relies on some .artist-card
// rules that originally shipped with the old homepage section.
import '../components/home/ArtistsSection.css';
import './Home.css';

const API_URL = import.meta.env.VITE_API_URL;

function useList(path, key) {
  const [state, setState] = useState({ items: [], ready: false });
  useEffect(() => {
    let alive = true;
    fetch(`${API_URL}${path}`)
      .then((res) => (res.ok ? res.json() : {}))
      .then((data) => alive && setState({ items: data[key] || [], ready: true }))
      .catch(() => alive && setState({ items: [], ready: true }));
    return () => {
      alive = false;
    };
  }, [path, key]);
  return state;
}

function Home() {
  // Same public endpoints the rest of the site uses. The API already returns
  // articles newest first and radio tracks in their admin-panel order.
  const articles = useList('/api/articles', 'articles');
  const tracks = useList('/api/radio-tracks', 'tracks');
  const artists = useList('/api/artists', 'artists');

  const carouselStories = articles.items.slice(0, 5);
  const latestStories = articles.items.slice(1, 4);
  const starredTrack = tracks.items.find((track) => track.featured) || null;

  return (
    <main className="page-main wp-home" aria-label="Home">
      <WolfpackBanner />
      <RotationTicker tracks={tracks.items} />
      <div className="site-container wp-layout">
        <div className="wp-layout__main">
          <StoryCarousel stories={carouselStories} />
          <TrackOfTheDay track={starredTrack} source="starred" />
          <LatestStories stories={latestStories} />
        </div>
        <RadioSidebar />
      </div>
      <FeaturedArtist track={starredTrack} artists={artists.items} />
    </main>
  );
}

export default Home;
