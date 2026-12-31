import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import placeholderArt from '../../assets/wolf_pic3.jpg';
import { formatDate, makeExcerpt } from '../../utils/articles.js';
import { useReducedMotion } from '../../utils/motion.js';

const INTERVAL = 7000;

function Slide({ story, active, index, count }) {
  const excerpt = makeExcerpt(story.content, 210);
  return (
    <Link
      to={`/stories/${story.slug}`}
      className={active ? 'wp-slide is-active' : 'wp-slide'}
      inert={!active}
      aria-hidden={!active}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
      data-testid="hero-story"
    >
      <div className="wp-slide__fill" style={{ backgroundImage: `url("${story.imageUrl || placeholderArt}")` }} aria-hidden="true" />
      <img src={story.imageUrl || placeholderArt} alt="" className="wp-slide__img" loading={index === 0 ? 'eager' : 'lazy'} />
      <div className="wp-slide__shade" aria-hidden="true" />
      <div className="wp-slide__body">
        <span className="wp-tag">Featured Story</span>
        <h2 className="wp-slide__title">{story.title}</h2>
        {excerpt && <p className="wp-slide__excerpt">{excerpt}</p>}
        <span className="wp-slide__meta">
          {story.authorName}
          {story.authorName && <span aria-hidden="true">&nbsp;&nbsp;·&nbsp;&nbsp;</span>}
          {formatDate(story.publishedAt || story.createdAt)}
        </span>
      </div>
      <span className="wp-slide__read">
        Read Story <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
      </span>
    </Link>
  );
}

// Up to five newest stories. Advances every 7s; pauses while hovered or while
// anything inside has keyboard focus; never autoplays under reduced motion.
function StoryCarousel({ stories }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const touch = useRef(null);
  const count = stories.length;
  const current = count ? index % count : 0;

  useEffect(() => {
    if (count < 2 || hovered || focused || reduced) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(id);
  }, [current, count, hovered, focused, reduced]);

  if (count === 0) return null;

  const go = (i) => setIndex(((i % count) + count) % count);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      className="wp-carousel"
      aria-roledescription="carousel"
      aria-label="Featured stories"
      data-testid="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(current - 1);
        if (e.key === 'ArrowRight') go(current + 1);
      }}
    >
      <div className="wp-carousel__slides" aria-live={hovered || focused || reduced ? 'polite' : 'off'}>
        {stories.map((story, i) => (
          <Slide key={story.id} story={story} active={i === current} index={i} count={count} />
        ))}
      </div>

      {count > 1 && (
        <div className="wp-carousel__controls">
          <button type="button" className="wp-carousel__arrow" onClick={() => go(current - 1)} aria-label="Previous story" data-testid="carousel-prev">
            <ChevronLeft size={15} strokeWidth={2.5} aria-hidden="true" />
          </button>
          <div className="wp-carousel__dots" role="tablist" aria-label="Choose a story">
            {stories.map((story, i) => (
              <button
                key={story.id}
                type="button"
                role="tab"
                className={i === current ? 'wp-carousel__dot is-active' : 'wp-carousel__dot'}
                aria-selected={i === current}
                aria-label={`Story ${i + 1}: ${story.title}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="wp-carousel__arrow" onClick={() => go(current + 1)} aria-label="Next story" data-testid="carousel-next">
            <ChevronRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

export default StoryCarousel;
