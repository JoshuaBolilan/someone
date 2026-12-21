import React from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Dual-layer crossfading background image component.
 * Renders both light and dark images stacked so switching themes
 * transitions smoothly with zero flashing, broken links, or layout shifts.
 */
function DynamicBackground({ variant = 'hero', position = 'center center', overlayClass = '' }) {
  const { isDark, backgrounds } = useTheme();
  const pair = backgrounds[variant] || backgrounds.hero;

  return (
    <div className="dynamic-bg" aria-hidden="true">
      <div
        className={`dynamic-bg__layer dynamic-bg__layer--light ${!isDark ? 'is-active' : ''}`}
        style={{
          backgroundImage: `url(${pair.light})`,
          backgroundPosition: position,
        }}
      />
      <div
        className={`dynamic-bg__layer dynamic-bg__layer--dark ${isDark ? 'is-active' : ''}`}
        style={{
          backgroundImage: `url(${pair.dark})`,
          backgroundPosition: position,
        }}
      />
      <div className={`dynamic-bg__overlay ${overlayClass}`} />
    </div>
  );
}

export default DynamicBackground;
