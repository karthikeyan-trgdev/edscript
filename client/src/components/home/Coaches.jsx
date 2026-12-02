import { BriefcaseBusiness, FolderOpen, Presentation } from 'lucide-react';
import content from '@shared/content.json';

const { coaches } = content.home;
const ICONS = { briefcase: BriefcaseBusiness, teach: Presentation, portfolio: FolderOpen };

// 03 / People who practise the craft + the coach standard
export default function Coaches() {
  return (
    <section className="hm-coach" id="coaches" aria-labelledby="hm-coach-title">
      <div className="container hm-coach__grid">
        <header className="hm-coach__head" data-aos="fade-up">
          <p className="eyebrow">{coaches.eyebrow}</p>
          <h2 className="sec-title" id="hm-coach-title">
            {coaches.title} <span className="text-accent">{coaches.titleAccent}</span>
          </h2>
          <p className="sec-sub">{coaches.text}</p>
        </header>

        <div className="hm-coach__standard">
          <p className="hm-label" data-aos="fade-up">{coaches.standardLabel}</p>
          <ul className="hm-coach__list">
            {coaches.standards.map((s, i) => {
              const Icon = ICONS[s.icon] || BriefcaseBusiness;
              return (
                <li className="hm-coach__item glass" key={s.title} data-aos="fade-up" data-aos-delay={i * 90}>
                  <span className="glass__fx" aria-hidden="true" />
                  <span className="hm-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.9} /></span>
                  <span>
                    <h3 className="hm-coach__title">{s.title}</h3>
                    <p className="hm-coach__text">{s.text}</p>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
