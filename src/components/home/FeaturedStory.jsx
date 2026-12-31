import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import placeholderArt from '../../assets/wolf_pic3.jpg';
import { formatDate, makeExcerpt } from '../../utils/articles.js';

// Newest article, shown as a cinematic image with the text over a dark gradient.
function FeaturedStory({ story }) {
  if (!story) return null;
  const excerpt = makeExcerpt(story.content, 190);
  return (
    <Link to={`/stories/${story.slug}`} className="wp-hero-story" data-testid="hero-story">
      <img src={story.imageUrl || placeholderArt} alt="" className="wp-hero-story__img" />
      <div className="wp-hero-story__shade" aria-hidden="true" />
      <div className="wp-hero-story__body">
        {story.tag && <span className="wp-tag">{story.tag}</span>}
        <h2 className="wp-hero-story__title">{story.title}</h2>
        {excerpt && <p className="wp-hero-story__excerpt">{excerpt}</p>}
        <div className="wp-hero-story__foot">
          <span className="wp-hero-story__meta">
            {story.authorName}
            {story.authorName && ' · '}
            {formatDate(story.publishedAt || story.createdAt)}
          </span>
          <span className="wp-btn wp-btn--primary">
            Read Story <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default FeaturedStory;
