import { Link } from 'react-router-dom';
import { ArrowRight, Radio as RadioIcon } from 'lucide-react';
import SpotifyPlaylistEmbed from '../radio/SpotifyPlaylistEmbed.jsx';
import wolfPic5 from '../../assets/wolf_pic5.jpg';
import placeholderArt from '../../assets/wolf_pic3.jpg';
import { formatDate, makeExcerpt } from '../../utils/articles.js';

const PLAYLIST_ID = '5BU7iuKWstCxQQ5C45Zg8Y';
const PLAYLIST_URL = `https://open.spotify.com/playlist/${PLAYLIST_ID}?si=c91a08c8045f4ecc`;

function FeaturedStory({ story }) {
  const image = story.imageUrl || placeholderArt;
  const excerpt = makeExcerpt(story.content, 200);
  return (
    <Link to={`/stories/${story.slug}`} className="wp-feature" data-testid="hero-story">
      <div className="wp-feature__media">
        {/* blurred copy fills the frame; the artwork itself is shown whole */}
        <div className="wp-feature__backdrop" style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />
        <img src={image} alt="" className="wp-feature__img" />
        <span className="wp-feature__flag">Featured Story</span>
      </div>
      <div className="wp-feature__body">
        {story.tag && <span className="wp-tag">{story.tag}</span>}
        <h2 className="wp-feature__title">{story.title}</h2>
        {excerpt && <p className="wp-feature__excerpt">{excerpt}</p>}
        <div className="wp-feature__foot">
          <span className="wp-meta">
            {story.authorName}
            {story.authorName && ' · '}
            {formatDate(story.publishedAt || story.createdAt)}
          </span>
          <span className="wp-feature__read">
            Read Story <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function HomeHero({ story, storiesReady }) {
  return (
    <section className="wp-hero" aria-label="Wolfpack Radio and featured story">
      <div className="wp-hero__bg" style={{ '--hero-bg-image': `url(${wolfPic5})` }} aria-hidden="true" />

      <div className="site-container wp-hero__grid">
        <div className="wp-hero__radio" data-testid="hero-radio">
          <div className="wp-hero__radio-head">
            <span className="wp-eyebrow">
              <RadioIcon size={13} strokeWidth={2.25} aria-hidden="true" /> Radio
            </span>
            <h1 className="wp-hero__title">
              Wolfpack <span>Radio</span>
            </h1>
            <p className="wp-hero__copy">Underground rap, lyricism, and new voices. Curated by ECHO + pluggpress.</p>
          </div>

          <SpotifyPlaylistEmbed
            className="wp-embed"
            playlistId={PLAYLIST_ID}
            title="Wolfpack Radio playlist on Spotify"
            height={152}
            theme="0"
          />

          <div className="wp-hero__actions">
            <Link to="/radio" className="wp-btn wp-btn--primary" data-testid="hero-radio-link">
              Go to Radio <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
            </Link>
            <a className="wp-btn wp-btn--ghost" href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer">
              Open in Spotify
            </a>
          </div>
        </div>

        <div className="wp-hero__story">
          <span className="wp-eyebrow wp-hero__story-label">Stories</span>
          {story ? (
            <FeaturedStory story={story} />
          ) : (
            storiesReady && (
              <Link to="/stories" className="wp-feature wp-feature--empty">
                <span className="wp-feature__title">Read the latest from Wolfpack.fm</span>
                <span className="wp-feature__read">
                  All Stories <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
                </span>
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
