import { useEffect, useState } from 'react';
import sanityClient from '../sanity/client';
import Reveal from './Reveal';
import Section from './Section';
import './Newsletter.css';

const NEWSLETTERS_QUERY = `*[_type == "newsletter"] | order(_createdAt desc) {
  _id,
  title,
  "pdfUrl": pdf.asset->url
}`;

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
          setLoadError('Newsletters are unavailable right now. Please try again later.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Section
      id="newsletter-archive"
      kicker="Newsletter"
      title="Our Newsletters"
      intro="Updates and stories from the Climate Collective Pune Environmental Foundation."
    >
      <div className="newsletters">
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
          items.map((item, index) => (
            <Reveal key={item._id || `${item.title}-${index}`} delay={index * 40}>
              <article className="newsletter-card">
                <h3>{item.title || 'Untitled newsletter'}</h3>
                {item.pdfUrl ? (
                  <a
                    className="newsletter-card__link"
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View PDF
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="newsletter-card__unavailable">
                    PDF unavailable
                  </span>
                )}
              </article>
            </Reveal>
          ))
        )}
      </div>
    </Section>
  );
}

export default Newsletter;
