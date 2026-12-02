import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import content from '@shared/content.json';
import { SmartLink } from '../../lib/nav.jsx';

gsap.registerPlugin(ScrollTrigger);

const { scholarships } = content.home;

// 06 / The EDSCRIPT Scholarship Programme
export default function HomeScholarships() {
  const tiersRef = useRef(null);

  // count each percentage up from 0 when the tiers scroll into view
  useEffect(() => {
    const nums = tiersRef.current?.querySelectorAll('[data-count]');
    if (!nums?.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      nums.forEach((el, i) => {
        const target = Number(el.dataset.count);
        const state = { v: 0 };
        el.textContent = '0';
        gsap.to(state, {
          v: target,
          duration: 1.8,
          delay: i * 0.15,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = String(Math.round(state.v)); },
          scrollTrigger: { trigger: tiersRef.current, start: 'top 85%', once: true },
        });
      });
    }, tiersRef);
    return () => {
      ctx.revert();
      nums.forEach((el) => { el.textContent = el.dataset.count; });
    };
  }, []);

  return (
    <section className="hm-sch" id="scholarships" aria-labelledby="hm-sch-title">
      <div className="container">
        <div className="hm-sch__panel">
          <div className="hm-sch__intro" data-aos="fade-up">
            <p className="eyebrow hm-sch__eyebrow">{scholarships.eyebrow}</p>
            <h2 className="sec-title hm-sch__title" id="hm-sch-title">
              {scholarships.title} <span className="hm-sch__accent">{scholarships.titleAccent}</span>
            </h2>
            <p className="hm-sch__text">{scholarships.text}</p>
            <SmartLink to="#admissions" className="btn btn--primary hm-sch__cta">
              <span>Ask about scholarships</span>
              <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2.4} />
            </SmartLink>
          </div>

          <ul className="hm-sch__tiers" ref={tiersRef}>
            {scholarships.tiers.map((t, i) => (
              <li className="hm-sch__tier" key={t.name} data-aos="fade-up" data-aos-delay={i * 100}>
                <span className="hm-sch__pct" aria-label={`${t.pct}%`}>
                  <span data-count={t.pct} aria-hidden="true">{t.pct}</span>
                  <span aria-hidden="true">%</span>
                </span>
                <span className="hm-sch__name">{t.name}</span>
              </li>
            ))}
          </ul>
          <p className="hm-sch__note">{scholarships.note}</p>
        </div>
      </div>
    </section>
  );
}
