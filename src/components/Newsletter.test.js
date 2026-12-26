import { render, screen, within } from '@testing-library/react';
import Newsletter from './Newsletter';
import sanityClient from '../sanity/client';

jest.mock('../sanity/client', () => ({
  __esModule: true,
  default: {
    fetch: jest.fn(),
  },
}));

afterEach(() => {
  sanityClient.fetch.mockReset();
});

test('shows the latest newsletter as a feature and older newsletters as compact cards', async () => {
  sanityClient.fetch.mockResolvedValue([
    {
      _id: 'newsletter-1',
      title: 'Todays Update',
      date: '2025-02-15',
      description: 'Stories from our latest community projects.',
      imageUrl: 'https://cdn.sanity.io/images/dbscf9i7/production/cover.jpg',
      pdfUrl: 'https://cdn.sanity.io/files/dbscf9i7/production/newsletter.pdf',
    },
    {
      _id: 'newsletter-2',
      title: 'Earlier Update',
      date: '2024-11-01',
      description: 'News from last year.',
      imageUrl: 'https://cdn.sanity.io/images/dbscf9i7/production/earlier.jpg',
      pdfUrl: 'https://cdn.sanity.io/files/dbscf9i7/production/earlier.pdf',
    },
    {
      _id: 'newsletter-3',
      title: 'Older Update Without Image',
      date: '2024-08-20',
      description: 'An archive item without a cover image.',
      pdfUrl: 'https://cdn.sanity.io/files/dbscf9i7/production/oldest.pdf',
    },
  ]);

  render(<Newsletter />);

  const featuredTitle = await screen.findByRole('heading', {
    name: 'Todays Update',
  });
  const featuredCard = featuredTitle.closest('article');
  expect(featuredCard).toHaveClass('newsletter-card--featured');
  expect(
    within(featuredCard).getByRole('img', { name: 'Todays Update' })
  ).toHaveAttribute(
    'src',
    'https://cdn.sanity.io/images/dbscf9i7/production/cover.jpg'
  );
  expect(
    within(featuredCard).getByText('February 15, 2025')
  ).toHaveAttribute('dateTime', '2025-02-15');
  expect(
    within(featuredCard).getByText(
      'Stories from our latest community projects.'
    )
  ).toBeInTheDocument();
  expect(
    within(featuredCard).getByRole('link', {
      name: 'View Newsletter: Todays Update',
    })
  ).toHaveAttribute(
    'href',
    'https://cdn.sanity.io/files/dbscf9i7/production/newsletter.pdf'
  );

  const compactTitle = screen.getByRole('heading', { name: 'Earlier Update' });
  const compactCard = compactTitle.closest('article');
  expect(compactCard).toHaveClass('newsletter-card--compact');
  expect(
    within(compactCard).getByRole('img', { name: 'Earlier Update' })
  ).toHaveAttribute(
    'src',
    'https://cdn.sanity.io/images/dbscf9i7/production/earlier.jpg'
  );
  expect(
    within(compactCard).getByText('November 1, 2024')
  ).toHaveAttribute('dateTime', '2024-11-01');
  expect(
    within(compactCard).getByText('News from last year.')
  ).toBeInTheDocument();
  expect(
    within(compactCard).getByRole('link', { name: 'View More: Earlier Update' })
  ).toHaveAttribute(
    'href',
    'https://cdn.sanity.io/files/dbscf9i7/production/earlier.pdf'
  );

  const fallbackCard = screen
    .getByRole('heading', { name: 'Older Update Without Image' })
    .closest('article');
  expect(
    within(fallbackCard).getByRole('img', { name: 'CCPEF logo' })
  ).toHaveAttribute('src', '/image/web_logo.png');

  expect(sanityClient.fetch).toHaveBeenCalledWith(
    expect.stringContaining('*[_type == "newsletter"]')
  );
  expect(sanityClient.fetch.mock.calls[0][0]).toContain(
    '"imageUrl": image.asset->url'
  );
  expect(sanityClient.fetch.mock.calls[0][0]).toContain('date,');
  expect(sanityClient.fetch.mock.calls[0][0]).toContain('description,');
  expect(sanityClient.fetch.mock.calls[0][0]).toContain(
    '"pdfUrl": pdf.asset->url'
  );
});

test('shows an explicit message when no newsletters are published', async () => {
  sanityClient.fetch.mockResolvedValue([]);

  render(<Newsletter />);

  expect(
    await screen.findByText('There are no newsletters to display.')
  ).toBeInTheDocument();
});
