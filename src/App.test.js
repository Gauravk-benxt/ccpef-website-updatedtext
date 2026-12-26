import { render, screen, within } from '@testing-library/react';
import App from './App';
import sanityClient from './sanity/client';

jest.mock('./sanity/client', () => ({
  __esModule: true,
  default: {
    fetch: jest.fn(),
  },
}));

beforeEach(() => {
  sanityClient.fetch.mockImplementation(() => new Promise(() => {}));
});

afterEach(() => {
  sanityClient.fetch.mockReset();
});

test('renders foundation hero heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', {
    name: /greener planet through[\s\S]*collective community\s+action/i,
  });
  expect(heading).toBeInTheDocument();
  expect(screen.queryByLabelText('Full Name *')).not.toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'Explore About Us' })
  ).toHaveAttribute('href', '/about');
  expect(
    screen.queryByText(/Vaishali Patkar is a pioneering civic leader/)
  ).not.toBeInTheDocument();
});

test('renders all events when the events page is opened directly', async () => {
  const originalPath = window.location.pathname;
  window.history.pushState({}, '', '/events');
  sanityClient.fetch.mockResolvedValue([
    {
      _id: 'past-event',
      title: 'Past event',
      date: '2020-01-01',
      status: 'Completed',
    },
    {
      _id: 'future-event',
      title: 'Future event',
      date: '2030-01-01',
      status: 'Upcoming',
    },
  ]);

  try {
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Past event' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Future event' })
    ).toBeInTheDocument();
  } finally {
    window.history.pushState({}, '', originalPath);
  }
});

test('renders the newsletter page and its published title and PDF', async () => {
  const originalPath = window.location.pathname;
  window.history.pushState({}, '', '/newsletter');
  sanityClient.fetch.mockResolvedValue([
    {
      _id: 'newsletter-1',
      title: 'Foundation Update',
      pdfUrl: 'https://cdn.sanity.io/files/dbscf9i7/production/update.pdf',
    },
  ]);

  try {
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Foundation Update' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: 'View Newsletter: Foundation Update',
      })
    ).toHaveAttribute(
      'href',
      'https://cdn.sanity.io/files/dbscf9i7/production/update.pdf'
    );
  } finally {
    window.history.pushState({}, '', originalPath);
  }
});

test('renders the contact form on its own page', () => {
  const originalPath = window.location.pathname;
  window.history.pushState({}, '', '/contact');

  try {
    render(<App />);

    expect(screen.getByLabelText('Full Name *')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Send an Inquiry' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /greener planet through/i })
    ).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Events' })).toHaveAttribute(
      'href',
      '/events'
    );
    expect(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole(
        'link',
        { name: 'Vision & Mission' }
      )
    ).toHaveAttribute('href', '/#vision');
  } finally {
    window.history.pushState({}, '', originalPath);
  }
});
test('renders complete leadership profiles on the About Us page', () => {
  const originalPath = window.location.pathname;
  window.history.pushState({}, '', '/about');

  try {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Leadership Profiles' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Vaishali Patkar is a pioneering civic leader/)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('Key Career Milestones & Civic Impact:')
    ).toHaveLength(2);
    expect(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole(
        'link',
        { name: 'About Us' }
      )
    ).toHaveAttribute('href', '/about');
  } finally {
    window.history.pushState({}, '', originalPath);
  }
});

test('renders projects on their own page', () => {
  const originalPath = window.location.pathname;
  window.history.pushState({}, '', '/projects');

  try {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Current & Landmark Ground Projects',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Pune Municipal Groundwater Cell & RWH Liaising' })
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole(
        'link',
        { name: 'Projects' }
      )
    ).toHaveAttribute('href', '/projects');
  } finally {
    window.history.pushState({}, '', originalPath);
  }
});
