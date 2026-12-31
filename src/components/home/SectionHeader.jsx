import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Section title with the blue vertical accent, a hairline rule and an
// optional outlined action button on the right.
function SectionHeader({ title, action }) {
  return (
    <div className="wp-sec__head">
      <h2 className="wp-sec__title">{title}</h2>
      <span className="wp-sec__rule" aria-hidden="true" />
      {action && (
        <Link to={action.to} className="wp-sec__action">
          {action.label}
          <ArrowRight size={13} strokeWidth={2.5} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
