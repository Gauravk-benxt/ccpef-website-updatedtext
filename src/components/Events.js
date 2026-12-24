import { useEffect, useState } from 'react';
import { events } from '../data/siteContent';
import sanityClient from '../sanity/client';
import Reveal from './Reveal';
import Section from './Section';
import './Events.css';

const EVENTS_QUERY = `*[_type == "event"] | order(date desc) {
  _id,
  date,
  type,
  status,
  title,
  time,
  place,
  facilitator,
  text,
  "image": image.asset->url,
  seats,
  registerHref
}`;

function formatEventDate(value) {
  if (!value) return 'Date to be announced';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function getEventStatus(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  date.setUTCHours(0, 0, 0, 0);

  return date.getTime() >= today.getTime() ? 'Upcoming' : 'Completed';
}

function mapSanityEvent(event) {
  return {
    id: event._id,
    title: event.title || 'Untitled event',
    date: formatEventDate(event.date),
    type: event.type || 'Event',
    status: event.status || getEventStatus(event.date),
    time: event.time || '',
    place: event.place || '',
    facilitator: event.facilitator
      ? event.facilitator.startsWith('Facilitated by:')
        ? event.facilitator
        : `Facilitated by: ${event.facilitator}`
      : '',
    text: event.text || '',
    image: event.image || '',
    imageAlt: event.title || '',
    seats: event.seats || '',
    registerHref: event.registerHref || '',
  };
}

function Events({ showAll = false }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [items, setItems] = useState(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;

    sanityClient
      .fetch(EVENTS_QUERY)
      .then((result) => {
        if (!Array.isArray(result)) {
          throw new Error('Sanity events query did not return an array');
        }
        if (isMounted) setItems(result.map(mapSanityEvent));
      })
      .catch((error) => {
        console.error('Unable to load events:', error);
        if (isMounted) {
          setItems(events.items);
          setLoadError('Live events are unavailable. Showing saved events instead.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleItems =
    items === null
      ? null
      : showAll
        ? items
        : items.filter((item) => item.status === 'Upcoming');

  return (
    <Section
      id="events"
      kicker={events.kicker}
      title={events.title}
      intro={events.intro}
    >
      <div className="events">
        {loadError && (
          <p className="event__meta" role="status">
            {loadError}
          </p>
        )}
        {items === null ? (
          <p className="event__meta" role="status">
            Loading events…
          </p>
        ) : visibleItems.length === 0 ? (
          <p className="event__meta" role="status">
            {showAll
              ? 'There are no events to display.'
              : 'There are no upcoming events to display.'}
          </p>
        ) : (
          visibleItems.map((item, index) => (
            <Reveal key={item.id || item.title} delay={index * 40}>
              <article
                className={`event${selectedEvent === item.title ? ' event--expanded' : ''}${
                  item.title ===
                  'Climate Emotions: System Thinking Brain Storming Session'
                    ? ' event--image-full'
                    : ''
                }`}
              >
                <div className="event__when">
                  <strong>{item.date}</strong>
                  {item.status && <span>{item.status}</span>}
                  {item.type && <span>{item.type}</span>}
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p className="event__meta">
                    {[item.time, item.place].filter(Boolean).join(' · ')}
                  </p>
                  {selectedEvent === item.title && (
                    <div className="event__details">
                      {item.image && (
                        <img
                          className="event__image"
                          src={item.image}
                          alt={item.imageAlt || item.title}
                        />
                      )}
                      {item.facilitator && (
                        <p className="event__meta">{item.facilitator}</p>
                      )}
                      {item.text && <p>{item.text}</p>}
                      {item.tags?.length > 0 && (
                        <div className="event__tags">
                          {item.tags.map((tag) => (
                            <span key={tag}>#{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="event__cta">
                  {item.seats && <small>{item.seats}</small>}
                  <button
                    className="event__details-toggle"
                    type="button"
                    aria-expanded={selectedEvent === item.title}
                    onClick={() =>
                      setSelectedEvent(
                        selectedEvent === item.title ? null : item.title
                      )
                    }
                  >
                    {selectedEvent === item.title ? 'Hide details' : 'View details'}
                  </button>
                  {item.registerHref ? (
                    <a
                      className="btn btn--primary"
                      href={item.registerHref}
                    >
                      RSVP / Register
                    </a>
                  ) : item.status === 'Completed' ? (
                    <span className="event__completed">Completed event</span>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))
        )}
      </div>
    </Section>
  );
}

export default Events;
