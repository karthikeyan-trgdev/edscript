import content from '@shared/content.json';
import Hero from '../components/Hero.jsx';
import Programs from '../components/Programs.jsx';
import Way from '../components/Way.jsx';
import Coaches from '../components/home/Coaches.jsx';
import WorkShowcase from '../components/home/WorkShowcase.jsx';
import GoFurther from '../components/home/GoFurther.jsx';
import HomeScholarships from '../components/home/HomeScholarships.jsx';
import HomeAdmissions from '../components/home/HomeAdmissions.jsx';
import Faq from '../components/Faq.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/home.css';

const { home } = content;

export default function HomePage({ ready }) {
  usePageTitle();
  return (
    <>
      <Hero ready={ready} />
      <Way data={home.method} className="way--home" part="method" />
      <Programs />
      <Way data={home.method} className="way--home way--journey" part="journey" />
      <Coaches />
      <WorkShowcase />
      <GoFurther />
      <HomeScholarships />
      <Faq data={home.faq} />
      <HomeAdmissions />
    </>
  );
}
