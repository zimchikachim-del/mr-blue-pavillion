import { useState } from 'react';
import { ClockIcon, FlameIcon, PlusIcon } from './Icons.jsx';
import DishImage from './ui/DishImage.jsx';
import QuantityStepper from './ui/QuantityStepper.jsx';
import { formatNaira } from '../lib/order.js';
import { useCart } from '../context/CartContext.jsx';

const SPICE_LABELS = ['Mild', 'Medium', 'Hot'];

export function SpiceLevel({ spice = 0 }) {
  if (!spice) return null;
  return (
    <span className="spice" title={`Spice level: ${SPICE_LABELS[spice - 1]}`}>
      {Array.from({ length: spice }, (_, index) => (
        <FlameIcon key={index} className="spice__flame" />
      ))}
      <span className="visually-hidden">{SPICE_LABELS[spice - 1]} heat</span>
    </span>
  );
}

export default function DishCard({ dish, featured = false }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    add(dish.id, quantity);
    setQuantity(1);
  };

  return (
    <article className={`dish-card ${featured ? 'dish-card--featured' : ''}`.trim()}>
      <div className="dish-card__media">
        <DishImage src={dish.image} alt={dish.name} eager={featured} />
        <div className="dish-card__badges">
          {dish.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <SpiceLevel spice={dish.spice} />
      </div>

      <div className="dish-card__body">
        <div className="dish-card__head">
          <h3 className="dish-card__name">{dish.name}</h3>
          <p className="dish-card__price">{formatNaira(dish.price)}</p>
        </div>
        <p className="dish-card__desc">{dish.description}</p>

        <div className="dish-card__foot">
          <span className="dish-card__meta">
            <ClockIcon />
            {dish.time}
          </span>

          <div className="dish-card__order">
            <QuantityStepper
              compact
              quantity={quantity}
              onChange={setQuantity}
              label={dish.name}
            />
            <button
              type="button"
              className="btn btn--add"
              onClick={handleAdd}
              aria-label={`Add ${quantity} ${dish.name} to your order`}
            >
              <PlusIcon />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
