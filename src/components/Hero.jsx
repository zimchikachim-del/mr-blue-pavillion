import { ArrowIcon, PinIcon, StarIcon, WhatsAppIcon } from './Icons.jsx';
import DishImage from './ui/DishImage.jsx';
import Stars from './ui/Stars.jsx';
import { formatNaira, enquiryLink } from '../lib/order.js';
import { DISHES, RESTAURANT } from '../data/menu.js';
import { useCart } from '../context/CartContext.jsx';

const signature = DISHES.find((dish) => dish.id === 'party-jollof');

export default function Hero() {
  const { add, openCart } = useCart();

  return (
    <section className="hero" id="top">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__photo">
          <DishImage
            src="/images/hero.webp"
            alt="Smoky party jollof rice with grilled chicken, plated at Mr Blue Pavilion in Enugu"
            sizes="100vw"
            eager
          />
        </div>
        <div className="hero__pattern" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__pill">
              <PinIcon /> Ocean Oil · Enugu
            </span>
          </p>

          <h1 className="hero__title">
            Taste the <em>soul</em> of Nigeria, plated for today.
          </h1>

          <p className="hero__text">
            Smoke-kissed jollof, hand-pounded yam, suya straight off the grill. Mr Blue Pavilion is
            a modern Nigerian kitchen and palm-wine bar where family recipes meet cold beer and a
            warm, contemporary table.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#menu">
              Explore the menu
              <ArrowIcon />
            </a>
            <a
              className="btn btn--whatsapp"
              href={enquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
          </div>

          <div className="hero__proof">
            <div className="hero__proof-item">
              <span className="hero__proof-value">
                <StarIcon filled />
                4.9
              </span>
              <span className="hero__proof-label">1,284 reviews</span>
            </div>
            <span className="hero__proof-rule" aria-hidden="true" />
            <div className="hero__proof-item">
              <span className="hero__proof-value">24</span>
              <span className="hero__proof-label">plates &amp; pours</span>
            </div>
            <span className="hero__proof-rule" aria-hidden="true" />
            <div className="hero__proof-item">
              <span className="hero__proof-value">35–50</span>
              <span className="hero__proof-label">min delivery</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <DishImage
              src="/images/jollof.webp"
              alt="A plate of party jollof rice"
              sizes="(max-width: 900px) 80vw, 40vw"
              eager
            />
            <span className="hero__frame-tag">
              <Stars rating={5} /> Chef&rsquo;s signature
            </span>
          </div>

          <div className="hero__card">
            <div className="hero__card-head">
              <p className="hero__card-kicker">Today&rsquo;s favourite</p>
              <h2 className="hero__card-name">{signature.name}</h2>
            </div>
            <p className="hero__card-price">
              {formatNaira(signature.price)}
              <span>per plate</span>
            </p>
            <button
              type="button"
              className="btn btn--primary btn--sm btn--block"
              onClick={() => {
                add(signature.id, 1);
                openCart();
              }}
            >
              Add to order
              <ArrowIcon />
            </button>
          </div>

          <div className="hero__seal" aria-hidden="true">
            <span>Est.</span>
            <strong>2011</strong>
            <span>Enugu</span>
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#story" aria-label="Scroll to our story">
        <span aria-hidden="true" />
        {RESTAURANT.deliveryNote}
      </a>
    </section>
  );
}
