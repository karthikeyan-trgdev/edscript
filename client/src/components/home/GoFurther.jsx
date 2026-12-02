import { BarChart3, BriefcaseBusiness, Clapperboard, Cpu, PenTool } from 'lucide-react';
import content from '@shared/content.json';
import futuresImg from '@assets/images/about-new.webp';

const { further } = content.home;
const ICONS = { film: Clapperboard, chart: BarChart3, cpu: Cpu, briefcase: BriefcaseBusiness, pen: PenTool };

// 05 / Built to go further: the categories EDSCRIPT runs now and plans next
export default function GoFurther() {
  return (
    <section className="hm-further" id="further" aria-labelledby="hm-further-title">
      <div className="container hm-further__grid">
        <header className="hm-further__head" data-aos="fade-up">
          <p className="eyebrow">{further.eyebrow}</p>
          <h2 className="sec-title" id="hm-further-title">
            {further.title} <span className="text-accent">{further.titleAccent}</span>
          </h2>
          <p className="sec-sub">{further.text}</p>
          <img className="hm-further__img" src={futuresImg} alt="" width="1447" height="1085" loading="lazy" decoding="async" />
        </header>

        <ul className="hm-further__list">
          {further.categories.map((c, i) => {
            const Icon = ICONS[c.icon] || Cpu;
            const live = c.status === 'Now open';
            return (
              <li className={`hm-further__item glass ${live ? 'is-live' : ''}`} key={c.title} data-aos="fade-up" data-aos-delay={i * 70}>
                <span className="glass__fx" aria-hidden="true" />
                <span className="hm-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.9} /></span>
                <h3 className="hm-further__title">{c.title}</h3>
                <span className="hm-further__status">{c.status}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
