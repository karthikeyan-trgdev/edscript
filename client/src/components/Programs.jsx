import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Video } from 'lucide-react';
import content from '@shared/content.json';
import programsBg from '@assets/images/about-bg.jpg';
import { cardImage, programIcons } from '../lib/programs.js';
import { SmartLink } from '../lib/nav.jsx';
import '../styles/programs.css';

gsap.registerPlugin(ScrollTrigger);

const { programs, courses = {} } = content;
// programs with a full course page link there; the rest jump to their row on /programs
const hrefFor = (slug) => (courses[slug] ? `/programs/${slug}` : `/programs#${slug}`);

const icons = programIcons;

// ---- slider settings ----
const AUTOPLAY_MS = 4000; // time each position stays before sliding on
const SPEED_MS = 750; // slide transition
// cards in view: 3 on desktop, 2 on tablets, 1 on phones
const perViewFor = (w) => (w > 1024 ? 3 : w > 640 ? 2 : 1);

export default function Programs() {
  const root = useRef(null);
  const viewport = useRef(null);
  const items = programs.items;
  const n = items.length;

  const [perView, setPerView] = useState(() => (typeof window === 'undefined' ? 3 : perViewFor(window.innerWidth)));
  const [pos, setPos] = useState(0); // index of the first visible card
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const reduced = useRef(false);

  // no loop: the slider stops at the first and the last card
  const maxPos = Math.max(0, n - perView);
  const canSlide = maxPos > 0;
  const atStart = pos <= 0;
  const atEnd = pos >= maxPos;

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onResize = () => setPerView(perViewFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  // keep the position valid when the number of cards in view changes
  useEffect(() => { setPos((p) => Math.min(p, maxPos)); }, [maxPos]);

  const go = useCallback((step) => setPos((p) => Math.min(Math.max(p + step, 0), maxPos)), [maxPos]);

  // autoplay: steps forward until the last card, then slides back to the first.
  // Runs only while on screen, tab visible, not hovered / focused, and motion allowed.
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setInView(en.isIntersecting), { threshold: 0.25 });
    if (viewport.current) io.observe(viewport.current);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  useEffect(() => {
    if (!canSlide || paused || tabHidden || !inView || reduced.current) return undefined;
    const t = setTimeout(() => setPos((p) => (p >= maxPos ? 0 : p + 1)), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [pos, paused, tabHidden, inView, canSlide, maxPos]);

  // swipe / drag
  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (d && Math.abs(e.clientX - d.x) > 8 && Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y)) d.moved = true;
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (d.moved && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    setTimeout(() => { drag.current = null; }, 0);
  };
  // a drag should not also open the card
  const onClickCapture = (e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } };


  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.programs__line-inner', {
          yPercent: 115,
          rotate: 2,
          duration: 1.2,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.programs__title', start: 'top 85%', once: true },
        });

        // slider rises in as it reaches the viewport
        gsap.from('.programs__slider', {
          y: 70,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.programs__slider', start: 'top 90%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Subtle 3D tilt that follows the pointer (pointer devices only)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = root.current.querySelectorAll('.program__card');
    const cleanups = [...cards].map((card) => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      const move = (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * 7);
        rx(py * -7);
      };
      const leave = () => { rx(0); ry(0); };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      return () => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section className="programs" id="programs" ref={root} aria-labelledby="programs-title">
      <div className="programs__bg" aria-hidden="true">
        <img src={programsBg} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container">
        <header className="programs__head">
          <div>
            <p className="eyebrow" data-aos="fade-up">{programs.eyebrow}</p>
            <h2 className="programs__title" id="programs-title">
              <span className="programs__line">
                <span className="programs__line-inner">{programs.titleLine}</span>
              </span>{' '}
              <span className="programs__line">
                <span className="programs__line-inner text-accent">{programs.titleAccent}</span>
              </span>
            </h2>
          </div>
          <p className="programs__desc" data-aos="fade-up" data-aos-delay="150">
            {programs.description}
          </p>
        </header>

        <div
          className="programs__slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="Our programmes"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
        >
          <div
            className="programs__viewport"
            ref={viewport}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { drag.current = null; }}
            onClickCapture={onClickCapture}
          >
            <ul
              className="programs__track"
              style={{ '--pv': perView, '--pos': pos, '--speed': `${SPEED_MS}ms` }}
            >
              {items.map((p, i) => {
                const Icon = icons[p.icon] || Video;
                const shown = i >= pos && i < pos + perView; // cards outside the window fade out (no clipping box, so the glass blur stays clean)
                return (
                  <li className={`program ${shown ? 'is-shown' : ''}`} key={`${p.slug}-${i}`} aria-hidden={!shown || undefined} inert={!shown || undefined}>
                    <SmartLink className="program__card glass" to={hrefFor(p.slug)} aria-label={p.title} draggable="false">
                      <span className="glass__fx" aria-hidden="true" />
                      <span className="program__media">
                        <img src={cardImage(p)} alt="" width="2000" height="1116" loading="lazy" decoding="async" draggable="false" />
                        <span className="program__shade" aria-hidden="true" />
                        <span className="program__icon" aria-hidden="true">
                          <Icon size={24} strokeWidth={1.8} />
                        </span>
                      </span>
                      <span className="program__body">
                        <span className="program__title">{p.title}</span>
                        <span className="program__arrow" aria-hidden="true">
                          <ArrowRight size={18} strokeWidth={2.4} />
                        </span>
                      </span>
                    </SmartLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {canSlide && (
            <div className="programs__controls">
              <button type="button" className="programs__nav" onClick={() => go(-1)} disabled={atStart} aria-label="Previous programme">
                <ArrowLeft size={20} strokeWidth={2.4} />
              </button>
              <div className="programs__dots">
                {Array.from({ length: maxPos + 1 }, (_, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`programs__dot ${i === pos ? 'is-active' : ''}`}
                    onClick={() => setPos(i)}
                    aria-label={`Show from ${items[i].title}`}
                    aria-current={i === pos || undefined}
                  />
                ))}
              </div>
              <button type="button" className="programs__nav" onClick={() => go(1)} disabled={atEnd} aria-label="Next programme">
                <ArrowRight size={20} strokeWidth={2.4} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
