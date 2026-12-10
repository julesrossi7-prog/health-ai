export const motion = {
  enterMs: 540,
  staggerMs: 100,
  expandMs: 690,
  collapseMs: 410,
  detailsDelayMs: 270,
  detailsInMs: 420,
  dragThreshold: 7,
  proximity: 14,
  returnMs: 470,
  connectionFadeMs: 310,
  releaseClickDelayMs: 240,
};

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function surfacePoint(element, surface) {
  const bounds = surface.getBoundingClientRect();
  const scale = bounds.width / surface.offsetWidth;
  const rect = element.getBoundingClientRect();
  return {
    x: (rect.x + rect.width / 2 - bounds.x) / scale,
    y: (rect.y + rect.height / 2 - bounds.y) / scale,
    r: Math.min(rect.width, rect.height) / (2 * scale),
    scale,
  };
}

export function enterBubble(node, [x, y], index) {
  return node.animate([
    { translate: `${x}px ${y}px`, scale: 0.78, opacity: 0.2 },
    { translate: '0px 0px', scale: 1.03, opacity: 1, offset: 0.77 },
    { translate: '0px 0px', scale: 1, opacity: 1 },
  ], { duration: motion.enterMs + index * motion.staggerMs, easing: 'cubic-bezier(.15,.63,.36,1)' });
}

export function expandBubble(panel, surface, origin, reverse = false) {
  const x = surface.clientWidth * 0.48;
  const y = surface.clientHeight * 0.46;
  const radius = Math.hypot(Math.max(x, surface.clientWidth - x), Math.max(y, surface.clientHeight - y)) + 20;
  const clip = (r, cx, cy) => `circle(${r}px at ${cx}px ${cy}px)`;
  return panel.animate([
    { clipPath: clip(origin.r, origin.x, origin.y), opacity: 0.58 },
    { clipPath: clip(radius * 0.49, (origin.x + x) / 2, (origin.y + y) / 2), opacity: 1, offset: 0.34 },
    { clipPath: clip(radius, x, y), opacity: 1 },
  ], { duration: reverse ? motion.collapseMs : motion.expandMs, direction: reverse ? 'reverse' : 'normal',
    easing: 'cubic-bezier(.24,.70,.25,1)', fill: 'both' });
}

export function revealDetails(panel) {
  return panel.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
    { duration: motion.detailsInMs, delay: motion.detailsDelayMs, easing: 'ease-out', fill: 'backwards' });
}

export function drawConnections(context, width, height, point, neighbors) {
  context.clearRect(0, 0, width, height);
  for (const neighbor of neighbors) {
    const dx = neighbor.x - point.x;
    const dy = neighbor.y - point.y;
    const distance = Math.hypot(dx, dy);
    const reach = point.r + neighbor.r + motion.proximity;
    if (distance >= reach) continue;
    const strength = 1 - distance / reach;
    const neck = Math.min(point.r, neighbor.r) * (0.27 + strength * 0.8);
    context.save();
    context.translate(point.x, point.y);
    context.rotate(Math.atan2(dy, dx));
    const glow = context.createLinearGradient(0, -neck, 0, neck);
    glow.addColorStop(0, '#89a5ff00');
    glow.addColorStop(0.28, '#9b95e7ba');
    glow.addColorStop(0.53, '#3951a7d6');
    glow.addColorStop(1, '#7896fc00');
    context.fillStyle = glow;
    context.globalAlpha = Math.min(1, strength * 2.9);
    context.beginPath();
    context.moveTo(0, -neck);
    context.bezierCurveTo(distance * 0.28, -neck * 0.23, distance * 0.68, -neck * 0.35, distance, -neck);
    context.lineTo(distance, neck);
    context.bezierCurveTo(distance * 0.68, neck * 0.35, distance * 0.28, neck * 0.23, 0, neck);
    context.fill();
    context.restore();
  }
}
