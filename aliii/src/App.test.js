import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

test('renders Jeremiah 29:11 centerpiece and theme switcher', () => {
  render(<App />);
  expect(screen.getAllByText(/Jeremiah 29:11/i).length).toBeGreaterThan(0);
  const toggleBtn = screen.getAllByRole('button', { name: /Switch to Dark Mode/i })[0];
  expect(toggleBtn).toBeInTheDocument();
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
});

test('toggles between Light Mode and Dark Mode and persists in localStorage', () => {
  render(<App />);
  const toggleBtn = screen.getAllByRole('button', { name: /Switch to Dark Mode/i })[0];
  fireEvent.click(toggleBtn);

  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  expect(window.localStorage.getItem('aliii-theme')).toBe('dark');
  expect(screen.getAllByRole('button', { name: /Switch to Light Mode/i }).length).toBeGreaterThan(0);

  // Switch back to Light Mode
  fireEvent.click(screen.getAllByRole('button', { name: /Switch to Light Mode/i })[0]);
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  expect(window.localStorage.getItem('aliii-theme')).toBe('light');
});

test('opens interactive Bible verse card without resetting Dark Mode', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /Switch to Dark Mode/i })[0]);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

  const cardBtn = screen.getByRole('button', { name: /When you feel tired/i });
  fireEvent.click(cardBtn);
  expect(cardBtn).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
});
