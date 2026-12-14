import { useCart } from '../context/CartContext.jsx';
import { formatNaira } from '../lib/order.js';
import { ArrowIcon } from './Icons.jsx';

/** Mobile-only sticky bar so the running order is always one tap away. */
export default function FloatingCart() {
  const { count, subtotal, isOpen, openCart } = useCart();
  const visible = count > 0 && !isOpen;

  return (
    <div className={`floating-cart ${visible ? 'is-visible' : ''}`.trim()} aria-hidden={!visible}>
      <div className="floating-cart__info">
        <span className="floating-cart__count">
          {count} item{count === 1 ? '' : 's'}
        </span>
        <span className="floating-cart__total">{formatNaira(subtotal)}</span>
      </div>
      <button type="button" className="btn btn--whatsapp" onClick={openCart} tabIndex={visible ? 0 : -1}>
        View order
        <ArrowIcon />
      </button>
    </div>
  );
}
