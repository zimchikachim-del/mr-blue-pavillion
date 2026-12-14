import { useState } from 'react';

/**
 * Dish photography with a graceful, on-brand fallback if an image cannot load,
 * so a card never collapses or shows a broken-image icon.
 */
export default function DishImage({ src, alt, className = '', sizes = '(max-width: 700px) 90vw, 33vw', eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`dish-image dish-image--fallback ${className}`.trim()} role="img" aria-label={alt}>
        <span aria-hidden="true">Mr Blue</span>
      </div>
    );
  }

  return (
    <img
      className={`dish-image ${className}`.trim()}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  );
}
