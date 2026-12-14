import { StarIcon } from '../Icons.jsx';

export default function Stars({ rating = 5, className = '' }) {
  return (
    <span className={`stars ${className}`.trim()} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} filled={index < rating} className={index < rating ? 'star' : 'star star--muted'} />
      ))}
    </span>
  );
}
