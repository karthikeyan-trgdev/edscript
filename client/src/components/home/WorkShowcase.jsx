import content from '@shared/content.json';
import imgMarketing from '@assets/images/marketing-campaign.webp';
import imgFilm from '@assets/images/short-film.webp';
import imgAi from '@assets/images/ai-workflow.webp';

const { work } = content.home;
const IMAGES = { marketing: imgMarketing, film: imgFilm, ai: imgAi };

// 04 / The work you could create
export default function WorkShowcase() {
  return (
    <section className="hm-work" id="work" aria-labelledby="hm-work-title">
      <div className="container">
        <header className="sec-head sec-head--center" data-aos="fade-up">
          <p className="eyebrow">{work.eyebrow}</p>
          <h2 className="sec-title" id="hm-work-title">
            {work.title} <span className="text-accent">{work.titleAccent}</span>
          </h2>
          <p className="sec-sub">{work.text}</p>
        </header>

        <ul className="hm-work__grid">
          {work.items.map((w, i) => (
            <li className="hm-work__card" key={w.title} data-aos="fade-up" data-aos-delay={i * 100}>
              <img src={IMAGES[w.image]} alt="" loading="lazy" decoding="async" />
              <span className="hm-work__shade" aria-hidden="true" />
              <span className="hm-work__body">
                <span className="hm-work__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="hm-work__title">{w.title}</h3>
                <p className="hm-work__text">{w.text}</p>
              </span>
            </li>
          ))}
        </ul>
        <p className="hm-note" data-aos="fade-up">{work.note}</p>
      </div>
    </section>
  );
}
