import { useEffect } from 'react';
import { CloseIcon, TrashIcon, WhatsAppIcon, BagIcon } from './Icons.jsx';
import DishImage from './ui/DishImage.jsx';
import QuantityStepper from './ui/QuantityStepper.jsx';
import { dishById, formatNaira, orderLink } from '../lib/order.js';
import { RESTAURANT } from '../data/menu.js';
import { useCart } from '../context/CartContext.jsx';

export default function CartDrawer() {
  const { lines, isOpen, closeCart, setQuantity, remove, clear, count, subtotal } = useCart();
  const checkoutHref = orderLink(lines);
  const empty = lines.length === 0;
  const hasAlcohol = lines.some((line) => dishById(line.id)?.ageRestricted);

  useEffect(() => {
    if (!isOpen) return;
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.scrollTop = 0;
  }, [isOpen]);

  return (
    <>
      <div
        className={`drawer-scrim ${isOpen ? 'is-open' : ''}`.trim()}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={`drawer ${isOpen ? 'is-open' : ''}`.trim()}
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="drawer__head">
          <div>
            <p className="drawer__kicker">Your order</p>
            <h2 className="drawer__title" id="cart-title">
              Mr Blue basket
            </h2>
            <p className="drawer__count">
              {empty
                ? 'Nothing here yet'
                : `${count} item${count === 1 ? '' : 's'} · ${formatNaira(subtotal)}`}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close your order">
            <CloseIcon />
          </button>
        </div>

        <div className="drawer__body">
          {empty ? (
            <div className="drawer__empty">
              <span className="drawer__empty-mark" aria-hidden="true">
                <BagIcon />
              </span>
              <h3>Your basket is empty</h3>
              <p>Pick a dish from the menu — jollof is always a safe place to start.</p>
              <a
                className="btn btn--primary btn--sm"
                href="#menu"
                onClick={closeCart}
              >
                Browse the menu
              </a>
            </div>
          ) : (
            lines.map((line) => (
              <div className="drawer-line" key={line.id}>
                <div className="drawer-line__thumb">
                  <DishImage src={line.image} alt={line.name} sizes="64px" />
                </div>
                <div className="drawer-line__info">
                  <p className="drawer-line__name">{line.name}</p>
                  <p className="drawer-line__unit">{formatNaira(line.price)} each</p>
                  <QuantityStepper
                    compact
                    quantity={line.quantity}
                    onChange={(next) => setQuantity(line.id, next)}
                    label={line.name}
                  />
                </div>
                <div className="drawer-line__side">
                  <span className="drawer-line__total">
                    {formatNaira(line.price * line.quantity)}
                  </span>
                  <button
                    type="button"
                    className="drawer-line__remove"
                    onClick={() => remove(line.id)}
                    aria-label={`Remove ${line.name} from your order`}
                  >
                    <TrashIcon />
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer__foot">
          <div className="drawer__row">
            <span className="drawer__row-label">Subtotal</span>
            <span className="drawer__row-value">{formatNaira(subtotal)}</span>
          </div>

          {empty ? (
            <button type="button" className="btn btn--whatsapp btn--block" disabled aria-disabled="true">
              <WhatsAppIcon />
              Checkout on WhatsApp
            </button>
          ) : (
            <a
              className="btn btn--whatsapp btn--block"
              href={checkoutHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeCart}
            >
              <WhatsAppIcon />
              Checkout on WhatsApp
            </a>
          )}

          <p className="drawer__hint">
            Opens WhatsApp with your meals, drinks, quantities and total ready to send.
            <br />
            Delivery from ₦1,500 across Enugu metropolis.
          </p>

          {hasAlcohol ? <p className="drawer__age">{RESTAURANT.ageNote}</p> : null}

          {empty ? null : (
            <button type="button" className="drawer__clear" onClick={clear}>
              Clear order
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
