import { fireEvent, render, screen } from '@testing-library/react';
import Events from './Events';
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

test('loads and displays events from Sanity', async () => {
  sanityClient.fetch.mockResolvedValue([
    {
      _id: 'community-workshop',
      title: 'Community Climate Workshop',
      text: 'Explore local climate solutions.',
      type: 'Workshop',
      status: 'Upcoming',
      place: 'Pune',
      date: '2030-10-24',
      facilitator: 'A. Organizer',
      registerHref: 'https://example.com/register',
      seats: '25 seats available',
      image: 'https://cdn.sanity.io/images/dbscf9i7/production/workshop.jpg',
    },
  ]);

  render(<Events />);

  expect(
    await screen.findByRole('heading', { name: 'Community Climate Workshop' })
  ).toBeInTheDocument();
  expect(sanityClient.fetch).toHaveBeenCalledWith(
    expect.stringContaining('*[_type == "event"]')
  );
  expect(sanityClient.fetch.mock.calls[0][0]).toContain(
    '"image": image.asset->url'
  );
  expect(screen.getByText('October 24, 2030')).toBeInTheDocument();
  expect(screen.getByText('Upcoming')).toBeInTheDocument();
  expect(screen.getByText('Workshop')).toBeInTheDocument();
  expect(screen.getByText('Pune')).toBeInTheDocument();
  expect(screen.getByText('25 seats available')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'RSVP / Register' })).toHaveAttribute(
    'href',
    'https://example.com/register'
  );

  fireEvent.click(screen.getByRole('button', { name: 'View details' }));
  expect(screen.getByRole('img', { name: 'Community Climate Workshop' })).toHaveAttribute(
    'src',
    'https://cdn.sanity.io/images/dbscf9i7/production/workshop.jpg'
  );
  expect(screen.getByText('Explore local climate solutions.')).toBeInTheDocument();
  expect(screen.getByText('Facilitated by: A. Organizer')).toBeInTheDocument();
});

test('shows only upcoming events in the home-page event list', async () => {
  sanityClient.fetch.mockResolvedValue([
    { _id: 'past-event', title: 'Past event', date: '2020-01-01' },
    { _id: 'future-event', title: 'Future event', date: '2030-01-01' },
  ]);

  render(<Events />);

  expect(
    await screen.findByRole('heading', { name: 'Future event' })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('heading', { name: 'Past event' })
  ).not.toBeInTheDocument();
});

test('shows upcoming and completed events when displaying the full list', async () => {
  sanityClient.fetch.mockResolvedValue([
    { _id: 'past-event', title: 'Past event', date: '2020-01-01' },
    { _id: 'future-event', title: 'Future event', date: '2030-01-01' },
  ]);

  render(<Events showAll />);

  expect(
    await screen.findByRole('heading', { name: 'Future event' })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Past event' })
  ).toBeInTheDocument();
  expect(screen.getByText('Completed')).toBeInTheDocument();
});
