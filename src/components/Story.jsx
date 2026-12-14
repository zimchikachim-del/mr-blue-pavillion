import { ArrowIcon, LeafIcon } from './Icons.jsx';
import Reveal from './ui/Reveal.jsx';
import DishImage from './ui/DishImage.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const STATS = [
  { value: '14 yrs', label: 'Cooking for Lagos' },
  { value: '100%', label: 'Fresh, daily market runs' },
  { value: '0', label: 'Artificial seasoning cubes' },
];

export default function Story() {
  return (
    <section className="section story" id="story">
      <div className="container story__grid">
        <Reveal className="story__media">
          <div className="story__photo story__photo--main">
            <DishImage
              src="/images/story-1.webp"
              alt="A chef stirring a pot of stew in the Àsà kitchen"
              sizes="(max-width: 900px) 80vw, 40vw"
            />
          </div>
          <div className="story__photo story__photo--small">
            <DishImage
              src="/images/story-2.webp"
              alt="Nigerian peppers and spices on a wooden table"
              sizes="(max-width: 900px) 40vw, 20vw"
            />
          </div>
          <div className="story__seal">
            <LeafIcon />
            <span>Farm to fire</span>
          </div>
        </Reveal>

        <div className="story__copy">
          <SectionHeading
            eyebrow="Our story"
            title={
              <>
                A family kitchen,
                <br />
                reimagined in Lekki.
              </>
            }
          />

          <Reveal delay={80}>
            <p className="story__text">
              Àsà began in 2011 as a Sunday pot of jollof shared with neighbours in Surulere. Three
              generations later, we still cook the way our grandmothers insisted: real pepper, real
              palm oil, and time — never shortcuts.
            </p>
            <p className="story__text">
              Today our open kitchen in Lekki Phase 1 plates those same recipes with a modern hand.
              Locally milled rice, fish from the morning market, spice blends ground in-house every
              week. Familiar food, served with care and a little bit of Lagos shine.
            </p>

            <ul className="story__stats">
              {STATS.map((stat) => (
                <li key={stat.label}>
                  <span className="story__stat-value">{stat.value}</span>
                  <span className="story__stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>

            <a className="btn btn--ghost" href="#popular">
              See what people order
              <ArrowIcon />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
