import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import Stars from './ui/Stars.jsx';
import { REVIEWS } from '../data/menu.js';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

export default function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Guest reviews"
          title="Loved by Lagos, one plate at a time"
          description="Real words from guests who order, dine and celebrate with us."
        />

        <div className="reviews__layout">
          <Reveal className="reviews__score">
            <p className="reviews__score-value">4.9</p>
            <Stars rating={5} className="stars--lg" />
            <p className="reviews__score-label">from 1,284 verified reviews</p>
            <ul className="reviews__score-list">
              <li>
                <span>Food quality</span>
                <strong>5.0</strong>
              </li>
              <li>
                <span>Delivery time</span>
                <strong>4.8</strong>
              </li>
              <li>
                <span>Packaging</span>
                <strong>4.9</strong>
              </li>
            </ul>
          </Reveal>

          <div className="reviews__grid">
            {REVIEWS.map((review, index) => (
              <Reveal as="article" key={review.name} delay={index * 60} className="review-card">
                <Stars rating={review.rating} />
                <blockquote className="review-card__quote">{review.quote}</blockquote>
                <footer className="review-card__foot">
                  <span className="review-card__avatar" aria-hidden="true">
                    {initials(review.name)}
                  </span>
                  <span>
                    <strong>{review.name}</strong>
                    <em>{review.role}</em>
                  </span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
