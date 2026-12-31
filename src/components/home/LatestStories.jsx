import { Link } from 'react-router-dom';
import placeholderArt from '../../assets/wolf_pic3.jpg';
import { formatDate, makeExcerpt } from '../../utils/articles.js';
import SectionHeader from './SectionHeader.jsx';

function LatestStories({ stories }) {
  if (stories.length === 0) return null;
  return (
    <section className="wp-latest" aria-label="Latest Stories">
      <SectionHeader title="Latest Stories" action={{ to: '/stories', label: 'View All Stories' }} />
      <div className="wp-stories" data-testid="latest-stories">
        {stories.map((story) => {
          const excerpt = makeExcerpt(story.content, 110);
          return (
            <Link key={story.id} to={`/stories/${story.slug}`} className="wp-card">
              <div className="wp-card__media">
                <img src={story.imageUrl || placeholderArt} alt="" className="wp-card__img" loading="lazy" />
              </div>
              <div className="wp-card__body">
                {story.tag && <span className="wp-tag wp-card__tag">{story.tag}</span>}
                <h3 className="wp-card__title">{story.title}</h3>
                {excerpt && <p className="wp-card__excerpt">{excerpt}</p>}
                <span className="wp-card__meta">
                  {story.authorName}
                  {story.authorName && <span aria-hidden="true">&nbsp;&nbsp;·&nbsp;&nbsp;</span>}
                  {formatDate(story.publishedAt || story.createdAt)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default LatestStories;
