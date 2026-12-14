import { useEffect, useState } from 'react';
import { CartIcon, CloseIcon, MenuIcon, WhatsAppIcon } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { enquiryLink } from '../lib/order.js';
import { useScrolled } from '../hooks/useReveal.js';

const LINKS = [
  { href: '#story', label: 'Our story' },
  { href: '#popular', label: 'Popular' },
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit us' },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(40);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`.trim()}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="Mr Blue Pavilion — home">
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

        <nav className="site-nav" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button type="button" className="icon-btn cart-btn" onClick={openCart} aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}>
            <CartIcon />
            {count > 0 ? <span className="cart-btn__badge">{count}</span> : null}
          </button>

          <a className="btn btn--sm btn--whatsapp" href={enquiryLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span className="btn__label">Order now</span>
          </a>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`.trim()} id="mobile-nav" aria-hidden={!mobileOpen}>
        <div className="mobile-nav__top">
          <span className="brand__name">Mr Blue Pavilion</span>
          <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <nav className="mobile-nav__links" aria-label="Mobile navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-nav__foot">
          <a className="btn btn--whatsapp btn--block" href={enquiryLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Chat with us on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn--ghost btn--block"
            onClick={() => {
              setMobileOpen(false);
              openCart();
            }}
          >
            <CartIcon />
            View your order ({count})
          </button>
        </div>
      </div>
    </header>
  );
}
