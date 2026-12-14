import DishCard from './DishCard.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { DISHES, POPULAR_IDS } from '../data/menu.js';

export default function Popular() {
  const dishes = POPULAR_IDS.map((id) => DISHES.find((dish) => dish.id === id)).filter(Boolean);

  return (
    <section className="section popular" id="popular">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Most ordered"
          title="The plates Lagos keeps coming back for"
          description="Four dishes that leave our kitchen more than any others — start here if it is your first visit."
        />

        <div className="popular__grid">
          {dishes.map((dish, index) => (
            <Reveal key={dish.id} delay={index * 70} className="popular__item">
              <DishCard dish={dish} featured />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
