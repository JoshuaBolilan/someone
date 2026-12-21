import React from 'react';
import { useTheme } from '../context/ThemeContext';

function ThemeToggle({ compact = false }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  return (
    <button
      type="button"
      className={`theme-toggle ${compact ? 'theme-toggle--compact' : ''} ${isDark ? 'is-dark' : 'is-light'}`}
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__thumb">
          <span className="theme-toggle__icon">{isDark ? '🌙' : '☀️'}</span>
        </span>
      </span>
      <span className="theme-toggle__label">
        {isDark ? 'Starlight' : 'Sunrise'}
      </span>
    </button>
  );
}

export default ThemeToggle;
