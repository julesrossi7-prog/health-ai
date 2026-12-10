import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import BubbleCluster from './BubbleCluster.jsx';
import Sparkles from './Sparkles.jsx';
import { appearances, bubbles, datePrompt } from './bubbleData.js';
import { expandBubble, reducedMotionQuery, revealDetails, surfacePoint } from './motion.js';

export default function BubbleExperience() {
  const [appearance, setAppearance] = useState('hybrid');
  const [session, setSession] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [replay, setReplay] = useState(0);
  const [reduce, setReduce] = useState(() => matchMedia(reducedMotionQuery).matches);
  const studio = useRef(null);
  const screen = useRef(null);
  const panel = useRef(null);
  const controls = useRef(null);
  const back = useRef(null);
  const animation = useRef(null);
  const reveal = useRef(null);
  const returnFocus = useRef(null);
  const isClosing = useRef(false);
  const detailId = useId();
  const introId = useId();
  const active = session?.item;

  useLayoutEffect(() => {
    function fit() {
      const available = innerWidth <= 760 ? 800 : Math.max(470, innerHeight - 60);
      studio.current.style.setProperty('--zoom', Math.min(1, (studio.current.clientWidth - 28) / 390, available / 800));
    }
    window.addEventListener('resize', fit);
    fit();
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const preference = matchMedia(reducedMotionQuery);
    const update = () => setReduce(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  function open(item, source) {
    if (session) return;
    setSession({ item, origin: surfacePoint(source.querySelector('.lens') ?? source, screen.current) });
    returnFocus.current = source;
  }

  function play(origin, reverse = false) {
    animation.current?.cancel();
    reveal.current?.cancel();
    animation.current = expandBubble(panel.current, screen.current, origin, reverse);
    if (!reverse) reveal.current = revealDetails(controls.current);
    return animation.current;
  }

  useLayoutEffect(() => {
    if (!session) {
      returnFocus.current?.focus({ preventScroll: true });
      returnFocus.current = null;
      return;
    }
    back.current.focus({ preventScroll: true });
    if (!matchMedia(reducedMotionQuery).matches) play(session.origin);
    return () => { animation.current?.cancel(); reveal.current?.cancel(); animation.current = null; };
  }, [session]);

  function close() {
    if (!session || isClosing.current) return;
    const finish = () => { isClosing.current = false; setSession(null); };
    if (reduce) { finish(); return; }
    isClosing.current = true;
    if (animation.current?.playState === 'running') animation.current.reverse();
    else play(session.origin, true);
    animation.current.finished.then(finish, finish);
  }

  useEffect(() => {
    function keydown(event) {
      if (event.key === 'Escape' && session) { event.preventDefault(); close(); }
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });

  return <main className="studio" ref={studio} data-style={appearance}>
    <aside className="review" aria-label="Prototype controls">
      <div className="review-brand"><span aria-hidden="true" />Health AI</div>
      <h1>Cracking<br /> the Bubble</h1>
      <p className="lead">Tap a bubble to explore what Emily shared about her friend’s wedding.</p>
      <fieldset className="styles">
        <legend>Bubble appearance</legend>
        {Object.entries(appearances).map(([id, label]) => <label key={id}>
          <input type="radio" name={`${detailId}-style`} value={id} checked={appearance === id} onChange={() => setAppearance(id)} />
          <span><i aria-hidden="true" />{label}</span>
        </label>)}
      </fieldset>
      <button className="replay" type="button" disabled={reduce} onClick={() => {
        if (!session) setReplay(count => count + 1);
        else if (!isClosing.current) play(session.origin);
      }}><span aria-hidden="true">↻</span><span>{reduce ? 'Motion reduced' : session ? 'Replay expansion' : 'Replay entrance'}</span></button>
    </aside>
    <div className="device"><div className="device-body">
      <article className="screen" ref={screen} aria-label="AI Health bubble prototype">
        <div className="system" aria-hidden="true"><span>9:41</span><i className="camera" /><span className="system-icons"><i />88%<i /></span></div>
        <section className="intro" aria-labelledby={introId} inert={Boolean(session)}>
          <div className="app-mark"><i aria-hidden="true" /> Health AI</div>
          <BubbleCluster items={bubbles} selected={active?.id} confirmed={confirmed} replay={replay} detailId={detailId} onOpen={open} />
          <div className="intro-copy">
            <h2 id={introId}>{confirmed ? '8 August. Got it, Emily.' : 'Oh Emily, how lovely!'}</h2>
            <p>{confirmed ? 'We’ll use the wedding date to make a plan that works for you.' : 'Léa’s getting married. Let’s make a plan that helps you feel good in your dress.'}</p>
          </div>
          <button type="button" className="primary" aria-controls={detailId} aria-expanded={active?.id === 'plan'} onClick={event => open(datePrompt, event.currentTarget)}>
            {confirmed ? 'Review the date' : 'Let’s plan it'} <span aria-hidden="true">→</span>
          </button>
        </section>
        <section id={detailId} className="detail" ref={panel} data-id={active?.id} aria-labelledby={`${detailId}-title`} aria-describedby={`${detailId}-note`} hidden={!active}>
          {active && <>
            <div className="texture" aria-hidden="true">
              {active.photo && <img alt="" src={active.photo} />}
              <div className="light" /><div className="orbit-mark" />
              <Sparkles count={62} seed={(active.id.length + 2) * 51} expanded />
            </div>
            <div className="detail-interface" ref={controls}>
              <header><button type="button" className="back" ref={back} aria-label="Back to bubbles" onClick={close}>←</button><span>{active.source}</span></header>
              <div className="detail-heading"><h2 id={`${detailId}-title`}>{active.title}</h2>{active.subtitle && <p>{active.subtitle}</p>}</div>
              <div className="detail-note"><span aria-hidden="true" /><p id={`${detailId}-note`}>{active.explanation}</p></div>
              {active.id === 'plan' && <button type="button" className="primary" onClick={() => { setConfirmed(true); close(); }}>Use 8 August <span aria-hidden="true">→</span></button>}
            </div>
          </>}
        </section>
        <div className="handle" aria-hidden="true" />
      </article>
    </div></div>
  </main>;
}
