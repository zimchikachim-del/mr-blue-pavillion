import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons.jsx';
import { RESTAURANT } from '../data/menu.js';
import { enquiryLink } from '../lib/order.js';

const NAV = [
  { href: '#story', label: 'Our story' },
  { href: '#popular', label: 'Popular dishes' },
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit us' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a className="brand brand--light" href="#top">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" role="presentation">
                <path d="M24 6c5.4 0 9 4.3 9 9.6 0 4-2.2 6.6-4.6 8.4H19.6C17.2 22.2 15 19.6 15 15.6 15 10.3 18.6 6 24 6Z" />
                <path d="M10 27h28c0 8-6.3 14-14 14S10 35 10 27Z" />
                <path d="M24 24v14" />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__name">Mr Blue Pavilion</span>
              <span className="brand__sub">Kitchen &amp; Bar</span>
            </span>
          </a>
          <p className="site-footer__tag">
            Modern Nigerian food and a properly stocked bar, cooked the way home taught us. Ocean
            Oil, Enugu.
          </p>
          <a className="btn btn--whatsapp btn--sm" href={enquiryLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Order on WhatsApp
          </a>
        </div>

        <nav className="site-footer__col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            {NAV.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__col">
          <h3>Contact</h3>
          <ul>
            <li>
              <PinIcon />
              <span>{RESTAURANT.addressLines.join(', ')}</span>
            </li>
            <li>
              <PhoneIcon />
              <a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3>Kitchen hours</h3>
          <ul className="site-footer__hours">
            {RESTAURANT.hours.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <strong>{row.time}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
        </p>
        <p className="site-footer__age">
          Strictly 18+ for beer, palm wine and spirits. Please drink responsibly.
        </p>
        <p className="site-footer__credit">
          Food photography sourced from openly licensed collections (CC BY / CC BY-SA) via
          Wikimedia Commons and Flickr.
        </p>
      </div>
    </footer>
  );
}
