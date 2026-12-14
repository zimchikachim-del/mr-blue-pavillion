import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, description, align = 'left', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow ? (
        <p className="eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {description ? <p className="section-heading__text">{description}</p> : null}
    </Reveal>
  );
}
