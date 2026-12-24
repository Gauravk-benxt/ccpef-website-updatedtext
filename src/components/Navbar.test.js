import { fireEvent, render, screen, within } from '@testing-library/react';
import Navbar from './Navbar';

test('provides Events and Newsletter links in the Events dropdown', () => {
  render(<Navbar />);
  const navigation = screen.getByRole('navigation', { name: 'Primary' });
  const navigationItems = Array.from(navigation.children);
  const eventsMenuButton = within(navigation).getByRole('button', {
    name: 'Events',
  });
  const aboutUsLink = within(navigation).getByRole('link', {
    name: 'About Us',
  });

  expect(navigationItems.indexOf(eventsMenuButton.parentElement)).toBeLessThan(
    navigationItems.indexOf(aboutUsLink)
  );
  expect(eventsMenuButton).toHaveAttribute('aria-expanded', 'false');
  fireEvent.mouseEnter(eventsMenuButton.parentElement);
  expect(eventsMenuButton).toHaveAttribute('aria-expanded', 'true');
  expect(
    within(navigation).getByRole('link', { name: 'Events' })
  ).toHaveAttribute('href', '/events');
  expect(
    within(navigation).getByRole('link', { name: 'Newsletter' })
  ).toHaveAttribute('href', '/newsletter');
  fireEvent.mouseLeave(eventsMenuButton.parentElement);
  expect(eventsMenuButton).toHaveAttribute('aria-expanded', 'false');
  expect(aboutUsLink).toHaveAttribute(
    'href',
    '/about'
  );
  expect(
    within(navigation).getByRole('link', { name: 'Projects' })
  ).toHaveAttribute(
    'href',
    '/projects'
  );
  expect(
    within(navigation).getByRole('link', { name: 'Contact' })
  ).toHaveAttribute(
    'href',
    '/contact'
  );
});

test('opens the Events dropdown from the mobile navigation', () => {
  render(<Navbar />);

  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  const navigation = screen.getByRole('navigation', { name: 'Primary' });
  const eventsMenuButton = within(navigation).getByRole('button', {
    name: 'Events',
  });

  expect(eventsMenuButton).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(eventsMenuButton);
  expect(eventsMenuButton).toHaveAttribute('aria-expanded', 'true');
  expect(
    within(navigation).getByRole('link', { name: 'Newsletter' })
  ).toHaveAttribute('href', '/newsletter');
});
