import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function SectionHeader({ index, eyebrow, title, action }) {
  return (
    <div className="wp-sec__head">
      <span className="wp-sec__index" aria-hidden="true">{index}</span>
      <div className="wp-sec__titles">
        <span className="wp-eyebrow">{eyebrow}</span>
        <h2 className="wp-sec__title">{title}</h2>
      </div>
      <span className="wp-sec__rule" aria-hidden="true" />
      {action && (
        <Link to={action.to} className="wp-btn wp-btn--ghost wp-sec__action">
          {action.label}
          <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
