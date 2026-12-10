import React, { useMemo } from 'react';

function random(seed) {
  const value = Math.sin(seed * 124.89 + 48.17) * 32756.23;
  return value - Math.floor(value);
}

export default function Sparkles({ count, seed, round = false, expanded = false }) {
  const points = useMemo(() => Array.from({ length: count }, (_, index) => {
    const n = index + seed;
    const angle = random(n) * Math.PI * 2;
    const radius = index % 3 === 0 ? Math.sqrt(random(n + 158)) * 0.42 : 0.46 + random(n + 142) * 0.12;
    const x = round ? 50 + Math.cos(angle) * radius * 100 : random(n + 210) * 100;
    const y = round ? 50 + Math.sin(angle) * radius * 100 : random(n + 320) * 100;
    return {
      '--px': `${x}%`, '--py': `${y}%`, '--size': `${0.5 + random(n + 164) * 1.25}px`,
      '--alpha': 0.24 + random(n + 178) * 0.64, '--period': `${2.6 + random(n + 188) * 3}s`,
      '--delay': `${-random(n + 194) * 4}s`, '--waver': `${-2 + random(n + 319) * 4}px`,
    };
  }), [count, seed, round]);
  const Element = expanded ? 'div' : 'span';
  return <Element className={expanded ? 'detail-sparkles sparkles' : 'sparkles'} aria-hidden="true">
    {points.map((style, index) => <i key={index} style={style} />)}
  </Element>;
}
