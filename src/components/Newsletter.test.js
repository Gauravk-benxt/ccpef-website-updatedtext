import { render, screen } from '@testing-library/react';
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

test('loads newsletter titles and linked PDF files from Sanity', async () => {
  sanityClient.fetch.mockResolvedValue([
    {
      _id: 'newsletter-1',
      title: 'Todays Update',
      pdfUrl: 'https://cdn.sanity.io/files/dbscf9i7/production/newsletter.pdf',
    },
  ]);

  render(<Newsletter />);

  expect(
    await screen.findByRole('heading', { name: 'Todays Update' })
  ).toBeInTheDocument();
  expect(sanityClient.fetch).toHaveBeenCalledWith(
    expect.stringContaining('*[_type == "newsletter"]')
  );
  expect(sanityClient.fetch.mock.calls[0][0]).toContain(
    '"pdfUrl": pdf.asset->url'
  );
  expect(screen.getByRole('link', { name: 'View PDF' })).toHaveAttribute(
    'href',
    'https://cdn.sanity.io/files/dbscf9i7/production/newsletter.pdf'
  );
});

test('shows an explicit message when no newsletters are published', async () => {
  sanityClient.fetch.mockResolvedValue([]);

  render(<Newsletter />);

  expect(
    await screen.findByText('There are no newsletters to display.')
  ).toBeInTheDocument();
});
