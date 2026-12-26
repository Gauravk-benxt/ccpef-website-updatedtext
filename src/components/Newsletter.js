import { useEffect, useState } from 'react';
import sanityClient from '../sanity/client';
import Reveal from './Reveal';
import Section from './Section';
import './Newsletter.css';

const NEWSLETTERS_QUERY = `*[_type == "newsletter"] | order(date desc) {
  _id,
  title,
  date,
  description,
  "imageUrl": image.asset->url,
  "pdfUrl": pdf.asset->url
}`;

function formatNewsletterDate(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function DocumentIcon() {
  return (
    <svg
      aria-hidden="true"
      className="newsletter__document-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4M9 12h6M9 16h6" />
    </svg>
  );
}

function NewsletterDate({ date }) {
  return date ? (
    <time className="newsletter__date" dateTime={date}>
      {formatNewsletterDate(date)}
    </time>
  ) : null;
}

function NewsletterPdfLink({ item, label, className }) {
  if (!item.pdfUrl) {
    return (
      <span className="newsletter__unavailable">PDF unavailable</span>
    );
  }

  return (
    <a
      className={className}
      href={item.pdfUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label}: ${item.title || 'Untitled newsletter'}`}
    >
      {label}
      <DocumentIcon />
    </a>
  );
}

function Newsletter() {
  const [items, setItems] = useState(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;

    sanityClient
      .fetch(NEWSLETTERS_QUERY)
      .then((result) => {
        if (!Array.isArray(result)) {
          throw new Error('Sanity newsletters query did not return an array');
        }
        if (isMounted) setItems(result);
      })
      .catch((error) => {
        console.error('Unable to load newsletters:', error);
        if (isMounted) {
          setItems([]);
          setLoadError(
            'Newsletters are unavailable right now. Please try again later.'
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredItem = items?.[0];
  const olderItems = items?.slice(1) || [];

  return (
    <Section
      id="newsletter-archive"
      kicker="Newsletter"
      title="Our Newsletters"
      intro="Updates and stories from the Climate Collective Pune Environmental Foundation."
    >
      {items === null ? (
        <p className="newsletter__status" role="status">
          Loading newsletters…
        </p>
      ) : loadError ? (
        <p className="newsletter__status" role="status">
          {loadError}
        </p>
      ) : items.length === 0 ? (
        <p className="newsletter__status" role="status">
          There are no newsletters to display.
        </p>
      ) : (
        <div className="newsletter-archive">
          <section className="newsletter-featured" aria-labelledby="newsletter-latest">
            <h3 className="newsletter__section-title" id="newsletter-latest">
              Latest Newsletter
            </h3>
            <article className="newsletter-card newsletter-card--featured">
              <div className="newsletter-card__body">
                <div className="newsletter-card__heading">
                  <h4>{featuredItem.title || 'Untitled newsletter'}</h4>
                  <NewsletterDate date={featuredItem.date} />
                </div>
                <div className="newsletter-card__featured-layout">
                  {featuredItem.imageUrl ? (
                    <img
                      className="newsletter-card__featured-image"
                      src={featuredItem.imageUrl}
                      alt={featuredItem.title || 'Newsletter cover'}
                    />
                  ) : (
                    <div
                      className="newsletter-card__featured-placeholder"
                      aria-hidden="true"
                    >
                      <img src="/image/web_logo.png" alt="" />
                    </div>
                  )}
                  <div className="newsletter-card__featured-content">
                    {featuredItem.description && (
                      <p className="newsletter-card__description">
                        {featuredItem.description}
                      </p>
                    )}
                    <NewsletterPdfLink
                      item={featuredItem}
                      label="View Newsletter"
                      className="newsletter__pdf-button"
                    />
                  </div>
                </div>
              </div>
            </article>
          </section>

          {olderItems.length > 0 && (
            <section
              className="newsletter-older"
              aria-labelledby="newsletter-archive-heading"
            >
              <h3
                className="newsletter__section-title"
                id="newsletter-archive-heading"
              >
                More Newsletters
              </h3>
              <div className="newsletter-compact-list">
                {olderItems.map((item, index) => (
                  <Reveal
                    key={item._id || `${item.title}-${index}`}
                    delay={index * 40}
                  >
                    <article className="newsletter-card newsletter-card--compact">
                      <div className="newsletter-card__brand">
                        {item.imageUrl ? (
                          <img
                            className="newsletter-card__archive-image"
                            src={item.imageUrl}
                            alt={item.title || 'Newsletter cover'}
                            loading="lazy"
                          />
                        ) : (
                          <img
                            className="newsletter-card__logo"
                            src="/image/web_logo.png"
                            alt="CCPEF logo"
                          />
                        )}
                      </div>
                      <div className="newsletter-card__content">
                        <div className="newsletter-card__heading">
                          <h4>{item.title || 'Untitled newsletter'}</h4>
                          <NewsletterDate date={item.date} />
                        </div>
                        {item.description && (
                          <p className="newsletter-card__description">
                            {item.description}
                          </p>
                        )}
                        <NewsletterPdfLink
                          item={item}
                          label="View More"
                          className="newsletter__pdf-button newsletter__pdf-button--compact"
                        />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </Section>
  );
}

export default Newsletter;
