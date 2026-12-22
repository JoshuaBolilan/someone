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

test('removes prayer content and renders interactive Little Reminders section', () => {
  render(<App />);
  expect(screen.queryByText(/Dear Heavenly Father/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Say Amen/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/A Prayer Over Your Life/i)).not.toBeInTheDocument();
  expect(screen.getByText(/I hope you always remember how special you are\./i)).toBeInTheDocument();

  const revealBtn = screen.getByRole('button', { name: /A Little Reminder for You/i });
  fireEvent.click(revealBtn);

  const anotherBtn = screen.getByRole('button', { name: /Show Me Another/i });
  const firstRef = screen.getByRole('heading', { level: 4 }).textContent;

  fireEvent.click(anotherBtn);
  const secondRef = screen.getByRole('heading', { level: 4 }).textContent;
  expect(secondRef).not.toBe(firstRef);
});

test('opens floating random Bible verse popup, prevents consecutive repeats, and closes cleanly', () => {
  render(<App />);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  // Verify it works seamlessly in Dark Mode
  fireEvent.click(screen.getAllByRole('button', { name: /Switch to Dark Mode/i })[0]);
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

  const triggerBtn = screen.getByRole('button', { name: /A Verse for You/i });
  fireEvent.click(triggerBtn);

  const dialog = screen.getByRole('dialog');
  expect(dialog).toBeInTheDocument();

  const anotherBtn = screen.getByRole('button', { name: /Show Another Verse/i });
  let prevRef = dialog.querySelector('#fv-modal-ref').textContent;

  for (let i = 0; i < 6; i += 1) {
    fireEvent.click(anotherBtn);
    const nextRef = dialog.querySelector('#fv-modal-ref').textContent;
    expect(nextRef).not.toBe(prevRef);
    prevRef = nextRef;
  }

  // Close with × button
  fireEvent.click(screen.getByRole('button', { name: /Close verse popup/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  // Reopen and close with Escape
  fireEvent.click(triggerBtn);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
});
