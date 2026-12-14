import { MinusIcon, PlusIcon } from '../Icons.jsx';

/** Accessible quantity control used on menu cards and inside the cart. */
export default function QuantityStepper({
  quantity,
  onChange,
  min = 1,
  max = 99,
  label,
  compact = false,
}) {
  const decrease = () => onChange(Math.max(min, quantity - 1));
  const increase = () => onChange(Math.min(max, quantity + 1));

  return (
    <div className={`stepper ${compact ? 'stepper--compact' : ''}`.trim()}>
      <button
        type="button"
        className="stepper__btn"
        onClick={decrease}
        disabled={quantity <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <MinusIcon />
      </button>
      <span className="stepper__value" aria-live="polite" aria-label={`Quantity ${quantity}`}>
        {quantity}
      </span>
      <button
        type="button"
        className="stepper__btn"
        onClick={increase}
        disabled={quantity >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
