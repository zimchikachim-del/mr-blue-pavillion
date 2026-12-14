const WORDS = [
  'Party Jollof',
  'Egusi & Pounded Yam',
  'Yaji Suya',
  'Amala & Ewedu',
  'Small Chops',
  'Goat Pepper Soup',
  'Puff Puff',
  'Ofada & Ayamase',
];

export default function Marquee() {
  const strip = [...WORDS, ...WORDS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {strip.map((word, index) => (
          <span className="marquee__item" key={`${word}-${index}`}>
            {word}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
