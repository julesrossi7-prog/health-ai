import React, { useEffect, useRef } from 'react';
import Sparkles from './Sparkles.jsx';
import { clamp, drawConnections, enterBubble, motion, reducedMotionQuery, surfacePoint } from './motion.js';

export default function BubbleCluster({ items, selected, confirmed, replay, detailId, onOpen }) {
  const cluster = useRef(null);
  const bridge = useRef(null);
  const gesture = useRef(null);
  const blocked = useRef(null);
  const fade = useRef(null);

  useEffect(() => {
    if (matchMedia(reducedMotionQuery).matches) return;
    const animations = Array.from(cluster.current.querySelectorAll('.bubble'), (node, index) =>
      enterBubble(node, items[index].entrance, index));
    return () => animations.forEach(animation => animation.cancel());
  }, [items, replay]);

  useEffect(() => {
    const canvas = bridge.current;
    const context = canvas.getContext('2d');
    const ratio = Math.min(devicePixelRatio, 2);
    function resize() {
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    function move(event) {
      const drag = gesture.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      const dx = (event.clientX - drag.startX) / drag.center.scale;
      const dy = (event.clientY - drag.startY) / drag.center.scale;
      if (!drag.moved && Math.hypot(dx, dy) < motion.dragThreshold) return;
      if (!drag.moved) {
        drag.moved = true;
        drag.node.classList.add('dragging');
        drag.node.setPointerCapture(event.pointerId);
        fade.current?.cancel();
      }
      const x = clamp(drag.center.x + dx, 39, canvas.offsetWidth - 39);
      const y = clamp(drag.center.y + dy, 21, canvas.offsetHeight - 13);
      drag.node.style.setProperty('--dx', `${x - drag.center.x}px`);
      drag.node.style.setProperty('--dy', `${y - drag.center.y}px`);
      if (context) drawConnections(context, canvas.offsetWidth, canvas.offsetHeight, { x, y, r: drag.center.r }, drag.neighbors);
    }
    function release(event) {
      const drag = gesture.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      gesture.current = null;
      if (!drag.moved) return;
      blocked.current = { node: drag.node, until: performance.now() + motion.releaseClickDelayMs };
      drag.node.classList.remove('dragging');
      drag.node.style.removeProperty('--dx');
      drag.node.style.removeProperty('--dy');
      if (matchMedia(reducedMotionQuery).matches) context?.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      else fade.current = canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion.connectionFadeMs, fill: 'forwards' });
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    canvas.parentElement.addEventListener('lostpointercapture', release);
    const parent = canvas.parentElement;
    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      parent.removeEventListener('lostpointercapture', release);
      fade.current?.cancel();
    };
  }, []);

  function begin(event) {
    if (selected || gesture.current || event.button !== 0) return;
    const node = event.currentTarget;
    const surface = cluster.current;
    const neighbors = Array.from(surface.querySelectorAll('.bubble')).filter(other => other !== node);
    gesture.current = { node, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
      center: surfacePoint(node, surface), neighbors: neighbors.map(other => surfacePoint(other, surface)), moved: false };
  }

  return <div className="cluster" ref={cluster} aria-label="Emily’s wedding context">
    <canvas className="bridge" ref={bridge} aria-hidden="true" />
    {items.map(item => {
      const showDate = confirmed && item.id === 'wedding';
      const [a, b, c] = item.colors;
      return <button key={item.id} type="button" className={`bubble ${item.id}`} data-id={item.id}
        style={{ '--diameter': `${item.size}px`, '--x': item.x, '--y': `${item.y}px`, '--layer': item.layer, '--a': a, '--b': b, '--c': c, '--return-ms': `${motion.returnMs}ms` }}
        aria-label={showDate ? 'Wedding, 8 August' : undefined} aria-controls={detailId} aria-expanded={selected === item.id}
        onPointerDown={begin} onClick={event => {
          if (event.detail && blocked.current?.node === event.currentTarget && performance.now() < blocked.current.until) return;
          onOpen(item, event.currentTarget);
        }}>
        <span className="lens">
          {item.photo && <img alt="" src={item.photo} draggable="false" />}
          <span className="ring" />
          <Sparkles count={item.particles} seed={item.seed} round />
        </span>
        <span className="bubble-label">{showDate ? '8 Aug' : item.label}</span>
      </button>;
    })}
  </div>;
}
