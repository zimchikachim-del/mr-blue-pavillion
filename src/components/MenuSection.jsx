import { useMemo, useState } from 'react';
import DishCard from './DishCard.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { CATEGORIES, DISHES } from '../data/menu.js';
import { WhatsAppIcon } from './Icons.jsx';
import { enquiryLink } from '../lib/order.js';

const TABS = [{ id: 'all', label: 'Everything' }, ...CATEGORIES];

export default function MenuSection() {
  const [active, setActive] = useState('all');

  const dishes = useMemo(
    () => (active === 'all' ? DISHES : DISHES.filter((dish) => dish.category === active)),
    [active],
  );

  return (
    <section className="section menu" id="menu">
      <div className="container">
        <div className="menu__head">
          <SectionHeading
            eyebrow="The menu"
            title="Every dish and every pour"
            description="Tap a category, choose your quantity and build your order — kitchen and bar together. We confirm everything on WhatsApp before the kitchen fires up."
          />
        </div>

        <div className="menu__tabs" role="group" aria-label="Filter menu by category">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab ${active === tab.id ? 'is-active' : ''}`.trim()}
              aria-pressed={active === tab.id}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {dishes.map((dish, index) => (
            <Reveal key={dish.id} delay={Math.min(index, 5) * 60} className="menu__item">
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>

        <Reveal className="menu__note">
          <p>
            <strong>Good to know:</strong> prices include VAT and delivery starts at ₦1,500 across
            Enugu metropolis. Beer, palm wine and spirits are strictly 18+ and a valid ID may be
            requested on delivery. Pay by transfer, card or cash on delivery.
          </p>
          <a className="btn btn--whatsapp btn--sm" href={enquiryLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Ask about a large order
          </a>
        </Reveal>
      </div>
    </section>
  );
}
