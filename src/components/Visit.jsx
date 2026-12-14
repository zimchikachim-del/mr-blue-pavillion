import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { RESTAURANT } from '../data/menu.js';
import { enquiryLink } from '../lib/order.js';

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(RESTAURANT.mapsQuery)}&output=embed`;
const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(RESTAURANT.mapsQuery)}`;

export default function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="container">
        <SectionHeading
          eyebrow="Find us"
          title="Come hungry, leave family"
          description="Walk in for lunch, sit with a cold beer or a jug of palm wine, book the corner table for a birthday — or let us bring Mr Blue Pavilion to your door."
        />

        <div className="visit__layout">
          <Reveal className="visit__details">
            <ul className="visit__list">
              <li>
                <span className="visit__icon" aria-hidden="true">
                  <PinIcon />
                </span>
                <div>
                  <h3>Address</h3>
                  <p>
                    {RESTAURANT.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                </div>
              </li>
              <li>
                <span className="visit__icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                <div>
                  <h3>Opening hours</h3>
                  <dl className="visit__hours">
                    {RESTAURANT.hours.map((row) => (
                      <div key={row.days}>
                        <dt>{row.days}</dt>
                        <dd>{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
              <li>
                <span className="visit__icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <div>
                  <h3>Reservations &amp; orders</h3>
                  <p>
                    <a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a>
                  </p>
                  <p>
                    <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
                  </p>
                </div>
              </li>
            </ul>

            <div className="visit__actions">
              <a className="btn btn--primary" href={enquiryLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <a className="btn btn--ghost" href={mapsDirections} target="_blank" rel="noopener noreferrer">
                <PinIcon />
                Get directions
              </a>
            </div>

            <div className="visit__mini">
              <MailIcon />
              <p>
                Private events and bulk drinks: our team replies within the hour, seven days a week.
              </p>
            </div>
          </Reveal>

          <Reveal className="visit__map" delay={100}>
            <iframe
              title={`Map showing ${RESTAURANT.name} at Ocean Oil, Enugu`}
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="visit__map-card">
              <div>
                <strong>{RESTAURANT.name}</strong>
                <span>{RESTAURANT.addressLines.slice(0, 2).join(', ')}</span>
              </div>
              <a href={mapsDirections} target="_blank" rel="noopener noreferrer" aria-label="Open directions in Google Maps">
                <ArrowIcon />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
