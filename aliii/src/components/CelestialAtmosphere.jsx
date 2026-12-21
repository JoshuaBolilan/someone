import React, { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

// Deterministic positions so layout never jumps on re-renders
const STAR_SEEDS = [
  { top: '6%', left: '8%', size: 2.4, delay: '0s', duration: '3.6s' },
  { top: '12%', left: '22%', size: 1.8, delay: '0.8s', duration: '4.4s' },
  { top: '18%', left: '42%', size: 2.2, delay: '1.5s', duration: '3.8s' },
  { top: '8%', left: '61%', size: 1.6, delay: '0.3s', duration: '5.1s' },
  { top: '14%', left: '78%', size: 2.8, delay: '1.2s', duration: '3.5s' },
  { top: '24%', left: '89%', size: 2.0, delay: '2.1s', duration: '4.2s' },
  { top: '29%', left: '14%', size: 2.6, delay: '1.9s', duration: '4.8s' },
  { top: '34%', left: '33%', size: 1.5, delay: '0.6s', duration: '3.9s' },
  { top: '31%', left: '67%', size: 2.3, delay: '2.4s', duration: '4.1s' },
  { top: '42%', left: '82%', size: 1.9, delay: '1.0s', duration: '5.0s' },
  { top: '48%', left: '5%', size: 2.2, delay: '2.7s', duration: '4.3s' },
  { top: '53%', left: '26%', size: 1.7, delay: '0.4s', duration: '4.6s' },
  { top: '58%', left: '74%', size: 2.5, delay: '1.6s', duration: '3.7s' },
  { top: '63%', left: '92%', size: 1.9, delay: '2.2s', duration: '4.9s' },
  { top: '69%', left: '17%', size: 2.0, delay: '0.9s', duration: '4.0s' },
  { top: '76%', left: '48%', size: 1.6, delay: '1.4s', duration: '5.2s' },
  { top: '81%', left: '84%', size: 2.4, delay: '2.0s', duration: '3.9s' },
  { top: '87%', left: '11%', size: 1.8, delay: '0.2s', duration: '4.7s' },
  { top: '16%', left: '53%', size: 1.4, delay: '2.6s', duration: '4.2s' },
  { top: '44%', left: '94%', size: 2.1, delay: '1.3s', duration: '3.4s' },
  { top: '72%', left: '62%', size: 1.5, delay: '0.5s', duration: '4.5s' },
  { top: '91%', left: '38%', size: 2.2, delay: '1.8s', duration: '4.1s' },
];

const SPARKLE_SEEDS = [
  { top: '19%', left: '12%', delay: '0.5s', duration: '5.5s' },
  { top: '26%', left: '72%', delay: '2.1s', duration: '6.2s' },
  { top: '54%', left: '86%', delay: '1.1s', duration: '5.8s' },
  { top: '64%', left: '9%', delay: '3.0s', duration: '6.4s' },
  { top: '79%', left: '68%', delay: '1.8s', duration: '5.2s' },
  { top: '38%', left: '47%', delay: '2.5s', duration: '6.8s' },
];

const SUN_MOTES = [
  { top: '16%', left: '15%', size: 14, delay: '0s', duration: '8s' },
  { top: '28%', left: '78%', size: 18, delay: '1.4s', duration: '9.5s' },
  { top: '46%', left: '10%', size: 12, delay: '2.2s', duration: '7.8s' },
  { top: '58%', left: '84%', size: 16, delay: '0.8s', duration: '10s' },
  { top: '74%', left: '24%', size: 10, delay: '3.1s', duration: '8.8s' },
  { top: '36%', left: '54%', size: 20, delay: '1.9s', duration: '11s' },
];

/**
 * Ambient atmospheric layer:
 * - Dark mode: soft twinkling stars, tiny four-point sparkles, gentle moon glow
 * - Light mode: subtle warm golden-hour sunlight glow & drifting soft motes
 */
function CelestialAtmosphere() {
  const { isDark } = useTheme();

  const stars = useMemo(() => STAR_SEEDS, []);
  const sparkles = useMemo(() => SPARKLE_SEEDS, []);
  const motes = useMemo(() => SUN_MOTES, []);

  return (
    <div className="atmosphere" aria-hidden="true">
      {/* Dark Mode Layer: Moon glow + stars + sparkles */}
      <div className={`atmosphere__night ${isDark ? 'is-visible' : ''}`}>
        <div className="atmosphere__moon-glow" />
        {stars.map((star, idx) => (
          <span
            key={idx}
            className="atmosphere__star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
        {sparkles.map((sp, idx) => (
          <span
            key={idx}
            className="atmosphere__sparkle"
            style={{
              top: sp.top,
              left: sp.left,
              animationDelay: sp.delay,
              animationDuration: sp.duration,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* Light Mode Layer: Soft sun glow + drifting warm motes */}
      <div className={`atmosphere__day ${!isDark ? 'is-visible' : ''}`}>
        <div className="atmosphere__sun-glow" />
        {motes.map((mote, idx) => (
          <span
            key={idx}
            className="atmosphere__mote"
            style={{
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default CelestialAtmosphere;
