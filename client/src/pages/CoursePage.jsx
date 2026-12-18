import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, ArrowUpRight, Award, BarChart3, Briefcase, CalendarDays, ChevronDown, ChevronRight,
  Clapperboard, Clock, FileText, Film, GraduationCap, Layers, LayoutTemplate, MapPin, Megaphone,
  MessageCircle, Mic, Palette, PenLine, Quote, Rocket, Scissors, ShieldCheck, Smartphone, Sparkles,
  Building2, Store, Target, TrendingUp, Users, Video, Wrench, Wallet, Lightbulb, Search, Bot, Camera, Handshake, Maximize, Pause, Play, Volume2, VolumeX,
} from 'lucide-react';
import content from '@shared/content.json';
import CtaBanner from '../components/CtaBanner.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { SmartLink } from '../lib/nav.jsx';
import { programImage, cardImage, programIcons } from '../lib/programs.js';
import { useLenisInstance } from '../hooks/useLenis.js';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/course.css';
import filmCreate from '@assets/images/directors/ai-filmmaking/ai-film-1.webp';
import filmEdit from '@assets/images/directors/ai-filmmaking/ai-film-2.webp';
import filmOutput from '@assets/images/directors/ai-filmmaking/ai-film-3.webp';
import podPlan from '@assets/images/directors/podcast/podcast-1.webp';
import podProduce from '@assets/images/directors/podcast/podcast-2.webp';
import podOutput from '@assets/images/directors/podcast/podcast-3.webp';
import brandDiscover from '@assets/images/directors/brand-storytelling/brand-1.webp';
import brandCraft from '@assets/images/directors/brand-storytelling/brand-2.webp';
import brandAmplify from '@assets/images/directors/brand-storytelling/brand-3.webp';
import mktStrategize from '@assets/images/directors/digital-marketing/image-1.webp';
import mktExecute from '@assets/images/directors/digital-marketing/image-2.webp';
import mktOptimize from '@assets/images/directors/digital-marketing/image-3.webp';
import socialCreate from '@assets/images/directors/social-media/image-1.webp';
import socialProduce from '@assets/images/directors/social-media/image-2.webp';
import socialGrow from '@assets/images/directors/social-media/image-3.webp';

// Overview picture strip (course slug -> steps)
const OVERVIEW_STEPS = {
  'ai-filmmaking': [
    { src: filmCreate, label: 'Create', alt: 'A director planning a storyboard' },
    { src: filmEdit, label: 'Edit', alt: 'A director cutting the film on an editing timeline' },
    { src: filmOutput, label: 'Output', alt: 'A director exporting the finished film' },
  ],
  podcasting: [
    { src: podPlan, label: 'Plan', alt: 'A podcaster planning an episode' },
    { src: podProduce, label: 'Produce', alt: 'A podcaster recording an episode in the studio' },
    { src: podOutput, label: 'Output', alt: 'A podcaster publishing the finished episode' },
  ],
  'brand-storytelling': [
    { src: brandDiscover, label: 'Discover', alt: 'A storyteller researching the brand and its audience' },
    { src: brandCraft, label: 'Craft', alt: 'A storyteller shaping the brand story' },
    { src: brandAmplify, label: 'Amplify', alt: 'A storyteller sharing the brand story across channels' },
  ],
  'digital-marketing': [
    { src: mktStrategize, label: 'Strategize', alt: 'A marketer planning a campaign strategy' },
    { src: mktExecute, label: 'Execute', alt: 'A marketer launching the campaign' },
    { src: mktOptimize, label: 'Optimize', alt: 'A marketer reviewing results to improve the campaign' },
  ],
  'social-media-content-creation': [
    { src: socialCreate, label: 'Create', alt: 'A creator planning social media content' },
    { src: socialProduce, label: 'Produce', alt: 'A creator filming and editing content' },
    { src: socialGrow, label: 'Grow', alt: 'A creator tracking audience growth' },
  ],
};

// Career role pictures, in the same order as course.careers (paths under assets/images)
const careerImgs = import.meta.glob(
  ['@assets/images/directors/*/*.webp', '@assets/images/career-and-business-application/*/*.webp'],
  { eager: true, import: 'default' },
);
const careerImg = (file) => careerImgs[Object.keys(careerImgs).find((k) => k.endsWith(`/${file}`))];
const CAREER_IMAGES = {
  'ai-filmmaking': [
    { file: 'directors/ai-filmmaking/AI-assisted filmmaker.webp', icon: Clapperboard },
    { file: 'directors/ai-filmmaking/Content and ad film producer.webp', icon: Megaphone },
    { file: 'directors/ai-filmmaking/Video editor with AI workflows.webp', icon: Scissors },
    { file: 'directors/ai-filmmaking/Freelance short-film.webp', icon: Film },
    { file: 'directors/ai-filmmaking/In-house video lead.webp', icon: Building2 },
  ],
  podcasting: [
    { file: 'career-and-business-application/Podcasting/Podcast host.webp', icon: Mic },
    { file: 'career-and-business-application/Podcasting/Audio and video editor.webp', icon: Scissors },
    { file: 'career-and-business-application/Podcasting/Branded-podcast.webp', icon: Building2 },
    { file: 'career-and-business-application/Podcasting/Interview and content lead.webp', icon: MessageCircle },
    { file: 'career-and-business-application/Podcasting/Creator monetising.webp', icon: Wallet },
  ],
  'brand-storytelling': [
    { file: 'career-and-business-application/Brand Storytelling/Brand strategist.webp', icon: Target },
    { file: 'career-and-business-application/Brand Storytelling/marketing manager.webp', icon: Briefcase },
    { file: 'career-and-business-application/Brand Storytelling/Content strategist.webp', icon: PenLine },
    { file: 'career-and-business-application/Brand Storytelling/Brand designer.webp', icon: Palette },
    { file: 'career-and-business-application/Brand Storytelling/Freelance brand consultant.webp', icon: Lightbulb },
    { file: 'career-and-business-application/Brand Storytelling/Founder launching.webp', icon: Rocket },
  ],
  'digital-marketing': [
    { file: 'career-and-business-application/AI Digital marketing/Digital marketing executive.webp', icon: Megaphone },
    { file: 'career-and-business-application/AI Digital marketing/Performance marketer.webp', icon: TrendingUp },
    { file: 'career-and-business-application/AI Digital marketing/SEO and content specialist.webp', icon: Search },
    { file: 'career-and-business-application/AI Digital marketing/Social media manager.webp', icon: Smartphone },
    { file: 'career-and-business-application/AI Digital marketing/Marketing automation specialist.webp', icon: Bot },
    { file: 'career-and-business-application/AI Digital marketing/Freelance consultant.webp', icon: Lightbulb },
    { file: 'career-and-business-application/AI Digital marketing/Founder running your brand.webp', icon: Rocket },
  ],
  'social-media-content-creation': [
    { file: 'career-and-business-application/Social media content/Content creator.webp', icon: Video },
    { file: 'career-and-business-application/Social media content/Social media manager.webp', icon: Smartphone },
    { file: 'career-and-business-application/Social media content/Short-form video editor.webp', icon: Scissors },
    { file: 'career-and-business-application/Social media content/Freelance content producer.webp', icon: Camera },
    { file: 'career-and-business-application/Social media content/Brand-partnership creator.webp', icon: Handshake },
  ],
};

gsap.registerPlugin(ScrollTrigger);

const { programs, courses = {}, courseCommon: common, scholarships } = content;

const ICONS = {
  clapper: Clapperboard, pen: PenLine, palette: Palette, briefcase: Briefcase, mic: Mic, cap: GraduationCap,
  rocket: Rocket, trending: TrendingUp, target: Target, sparkles: Sparkles, store: Store, users: Users,
  film: Film, layers: Layers, file: FileText, award: Award, scissors: Scissors, layout: LayoutTemplate,
  megaphone: Megaphone, chart: BarChart3, smartphone: Smartphone,
};

const SECTIONS = [
  ['overview', 'Overview'],
  ['audience', 'Who it’s for'],
  ['curriculum', 'Curriculum'],
  ['create', 'What you’ll create'],
  ['details', 'Course details'],
  ['careers', 'Careers'],
  ['faqs', 'FAQs'],
];
const SUBNAV_OFFSET = -170; // fixed navbar + sticky section nav
// old course URLs that still get shared around
const RENAMED = { 'influencer-creator-marketing': 'social-media-content-creation' };

export default function CoursePage({ ready }) {
  const { slug } = useParams();
  if (RENAMED[slug]) return <Navigate to={`/programs/${RENAMED[slug]}`} replace />;
  const course = courses[slug];
  const index = programs.items.findIndex((p) => p.slug === slug);
  if (!course || index < 0) return <NotFoundPage ready={ready} />;
  return <Course key={slug} course={course} program={programs.items[index]} index={index} ready={ready} />;
}

function Course({ course, program, index, ready }) {
  usePageTitle(course.name);
  const root = useRef(null);
  const lenis = useLenisInstance();
  const [active, setActive] = useState('overview');

  // hero video: YouTube with its own controls turned off, and our own play/pause, sound and
  // full-screen buttons on top. Mounted just after the page intro so loading it can't hold the intro up.
  const [videoOn, setVideoOn] = useState(false);
  useEffect(() => {
    if (!ready || !program.heroVideo) return undefined;
    const t = setTimeout(() => setVideoOn(true), 1200);
    return () => clearTimeout(t);
  }, [ready, program.heroVideo]);
  const wrapRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  // players[0] is the one on screen; players[1], if any, is a sound-enabled copy loading behind it
  const [players, setPlayers] = useState([{ id: 0, mute: 1, start: 0 }]);
  const playersRef = useRef(players);
  playersRef.current = players;
  const frames = useRef({});
  const info = useRef({}); // latest state YouTube reported for the player on screen
  // YouTube shows its own buttons for the first seconds of playback; keep the player faded out until then
  const [shown, setShown] = useState(false);
  const ytCommand = (func, args = [], id = playersRef.current[0].id) => {
    frames.current[id]?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  };
  useEffect(() => {
    if (!videoOn) return undefined;
    const onMsg = (e) => {
      const [active, pending] = playersRef.current;
      const id = [active, pending].find((p) => p && frames.current[p.id]?.contentWindow === e.source)?.id;
      if (id === undefined) return;
      let d;
      try { d = JSON.parse(e.data); } catch { return; }
      const playing = d?.event === 'onReady' || (d?.event === 'infoDelivery' && d.info?.playerState === 1);
      if (playing) ytCommand('unloadModule', ['captions'], id);
      if (id === active.id) {
        if (d?.event === 'infoDelivery') {
          Object.assign(info.current, d.info);
          if (typeof d.info.currentTime === 'number' && d.info.currentTime >= 3.5) setShown(true);
        }
      } else if (d?.event === 'infoDelivery' && d.info?.playerState === 1) {
        // the sound-enabled copy is playing: swap it in, no blackout
        ytCommand('unMute', [], id);
        ytCommand('setVolume', [100], id);
        info.current = { muted: false, playerState: 1 };
        setPlayers([pending]);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [videoOn]);
  const toggleSound = () => {
    if (!muted) {
      ytCommand('mute');
      setMuted(true);
      return;
    }
    // try the instant way first: unmute the player that is already running
    ytCommand('unMute');
    ytCommand('setVolume', [100]);
    ytCommand('playVideo');
    setMuted(false);
    setPaused(false);
    info.current.muted = undefined;
    const from = info.current.currentTime || 0;
    setTimeout(() => {
      const { muted: m, playerState } = info.current;
      if (m === false && playerState === 1) return; // it worked
      // the browser blocked it: load a sound-enabled copy behind the current one and swap when it plays
      const t = Math.floor(info.current.currentTime || from);
      setPlayers((ps) => (ps.length > 1 ? ps : [ps[0], { id: ps[0].id + 1, mute: 0, start: t + 1 }]));
    }, 700);
  };
  const togglePlay = () => {
    ytCommand(paused ? 'playVideo' : 'pauseVideo');
    setPaused(!paused);
  };
  const fullScreen = () => {
    const el = wrapRef.current;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else (el?.requestFullscreen || el?.webkitRequestFullscreen)?.call(el);
  };

  const d = course.details;
  const ProgramIcon = programIcons[program.icon] || Video;
  const num = String(index + 1).padStart(2, '0');
  const rule = course.rule || common.rule;
  const [audLead, audAccent] = course.audienceHeading || ['Built for people who', 'make things.'];

  // split the name so its last word takes the accent colour
  const words = course.name.split(' ');
  const nameLead = words.slice(0, -1).join(' ');
  const nameAccent = words.at(-1);

  const facts = [
    d.durationShort && { icon: CalendarDays, label: 'Duration', value: d.durationShort },
    { icon: Clock, label: 'Sessions', value: d.sessionsShort || '3 a week, 2 hrs' },
    d.hours && { icon: Video, label: 'Live learning', value: d.hours },
    { icon: MapPin, label: 'Mode', value: 'Offline, in-centre' },
  ].filter(Boolean);

  const spec = [
    ['Duration', d.duration],
    ['Sessions', d.sessions || common.sessionFormat],
    ['Live learning hours', d.hours],
    ['Mode', common.mode],
    ['Approach', common.approach],
    ['Level', d.level],
    ['Eligibility', d.eligibility],
  ].filter(([, v]) => v);

  const others = programs.items.filter((p) => p.slug !== program.slug && courses[p.slug]);

  // ---- motion ----
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // hero intro, once the preloader has opened
        gsap.set('.chero__line-inner', { yPercent: 115, rotate: 2 });
        gsap.set('.chero__fade', { y: 24, opacity: 0 });
        // the video frame only fades in: animating a clip-path over a playing YouTube player is heavy
        if (program.heroVideo) gsap.set('.chero__media', { opacity: 0 });
        else {
          gsap.set('.chero__media', { clipPath: 'inset(12% 10% 12% 10% round 32px)' });
          gsap.set('.chero__media img', { scale: 1.25 });
        }
        if (ready) {
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
          if (program.heroVideo) tl.to('.chero__media', { opacity: 1, duration: 1, ease: 'power2.out', clearProps: 'opacity' }, 0);
          else {
            tl.to('.chero__media', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, clearProps: 'clipPath' }, 0)
              .to('.chero__media img', { scale: 1.08, duration: 2 }, 0);
          }
          tl.to('.chero__line-inner', { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12 }, 0.2)
            .to('.chero__fade', { y: 0, opacity: 1, duration: 1, stagger: 0.07, clearProps: 'transform' }, 0.4);
          // safety net: if the animation hasn't finished (a stalled frame loop), show everything anyway
          const safety = setTimeout(() => { if (tl.progress() < 1) tl.progress(1); }, 3200);
          return () => clearTimeout(safety);
        }

        // hero image drifts as you scroll away
        if (!program.heroVideo) gsap.fromTo('.chero__media img', { yPercent: 0 }, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.chero', start: 'top top', end: 'bottom top', scrub: true },
        });

        // curriculum line fills as you read down the modules
        gsap.fromTo('.cmods__fill', { scaleY: 0 }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.cmods', start: 'top 70%', end: 'bottom 60%', scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // highlight the section in view
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // the section nav gets a frosted backdrop once it sticks under the navbar
  const subRef = useRef(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = subRef.current;
    if (!el) return undefined;
    const check = () => {
      const top = parseFloat(getComputedStyle(el).top) || 0;
      setStuck(el.getBoundingClientRect().top <= top + 1);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  // keep the active chip in view in the (scrollable) sub-nav on small screens
  useEffect(() => {
    const chip = root.current?.querySelector(`.csub__link[data-id="${active}"]`);
    const track = chip?.parentElement;
    if (!chip || !track || track.scrollWidth <= track.clientWidth) return;
    track.scrollTo({ left: chip.offsetLeft - track.clientWidth / 2 + chip.offsetWidth / 2, behavior: 'smooth' });
  }, [active]);

  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: SUBNAV_OFFSET, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + SUBNAV_OFFSET, behavior: 'smooth' });
  };

  return (
    <div className="course" ref={root}>
      {/* ================= hero ================= */}
      <section className="chero" aria-labelledby="course-title">
        <div className="chero__orb" aria-hidden="true" />
        <div className="container chero__grid">
          <div className="chero__copy">
            <nav className="chero__crumbs glass chero__fade" aria-label="Breadcrumb">
              <span className="glass__fx" aria-hidden="true" />
              <SmartLink to="/">Home</SmartLink>
              <ChevronRight size={14} strokeWidth={2.4} aria-hidden="true" />
              <SmartLink to="/programs">Programs</SmartLink>
              <ChevronRight size={14} strokeWidth={2.4} aria-hidden="true" />
              <span aria-current="page">{course.name}</span>
            </nav>

            <p className="eyebrow chero__fade">Program {num}{d.durationShort ? ` · ${d.durationShort}` : ''}</p>
            <h1 className="chero__title" id="course-title">
              {nameLead && <span className="chero__line"><span className="chero__line-inner">{nameLead}</span></span>}
              <span className="chero__line"><span className="chero__line-inner text-accent">{nameAccent}.</span></span>
            </h1>
            <p className="chero__headline chero__fade">{course.headline}</p>

            <div className="chero__actions chero__fade">
              <SmartLink to={`/register?program=${program.slug}`} className="btn btn--primary btn--lg">
                <span>Apply for this course</span>
                <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2.4} />
              </SmartLink>
              <SmartLink to="/contact" className="btn btn--glass glass btn--lg">
                <span className="glass__fx" aria-hidden="true" />
                <MessageCircle size={17} strokeWidth={2.2} aria-hidden="true" />
                <span>Talk to us</span>
              </SmartLink>
            </div>

            <ul className="chero__facts">
              {facts.map(({ icon: Icon, label, value }) => (
                <li className="chero__fact glass chero__fade" key={label}>
                  <span className="glass__fx" aria-hidden="true" />
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span><small>{label}</small>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {program.heroVideo ? (
            <figure className="chero__media chero__media--video" ref={wrapRef}>
              {videoOn && (
                <span className={`chero__video ${shown ? 'is-shown' : ''}`} aria-hidden="true">
                  {players.map((p, k) => (
                    <iframe
                      key={p.id}
                      className={k ? 'is-pending' : ''}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      src={`https://www.youtube-nocookie.com/embed/${program.heroVideo}?autoplay=1&mute=${p.mute}&start=${p.start}&loop=1&playlist=${program.heroVideo}&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`}
                      ref={(el) => { if (el) frames.current[p.id] = el; else delete frames.current[p.id]; }}
                      onLoad={(e) => e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), '*')}
                      title={`${program.title} video`}
                      tabIndex={-1}
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ))}
                </span>
              )}
              {/* clicking anywhere on the video plays / pauses it */}
              <button type="button" className={`chero__vplay ${paused ? 'is-paused' : ''}`} onClick={togglePlay} aria-label={paused ? 'Play video' : 'Pause video'}>
                <span className="chero__vplay-icon">
                  {paused ? <Play size={30} strokeWidth={2} fill="currentColor" /> : <Pause size={30} strokeWidth={2} fill="currentColor" />}
                </span>
              </button>
              <span className="chero__vctrl">
                <button type="button" className="chero__vbtn" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} title={muted ? 'Sound on' : 'Sound off'}>
                  {muted ? <VolumeX size={18} strokeWidth={2} /> : <Volume2 size={18} strokeWidth={2} />}
                </button>
                <button type="button" className="chero__vbtn" onClick={fullScreen} aria-label="Full screen" title="Full screen">
                  <Maximize size={18} strokeWidth={2} />
                </button>
              </span>
            </figure>
          ) : (
            <figure className="chero__media">
              <img src={cardImage(program)} alt="" width="2000" height="1116" decoding="async" />
              <span className="chero__shade" aria-hidden="true" />
              <span className="chero__corner chero__corner--tl" aria-hidden="true" />
              <span className="chero__corner chero__corner--tr" aria-hidden="true" />
              <span className="chero__corner chero__corner--bl" aria-hidden="true" />
              <span className="chero__corner chero__corner--br" aria-hidden="true" />
              {program.slug === 'ai-filmmaking' && <span className="chero__rec" aria-hidden="true"><i /> REC</span>}
            </figure>
          )}
        </div>
      </section>

      {/* ================= sticky section nav ================= */}
      <nav className={`csub ${stuck ? 'is-stuck' : ''}`} ref={subRef} aria-label="On this page">
        <div className="container">
          <div className="csub__bar glass">
            <span className="glass__fx" aria-hidden="true" />
            <div className="csub__track">
              {SECTIONS.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  data-id={id}
                  className={`csub__link ${active === id ? 'is-active' : ''}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => jump(e, id)}
                >
                  {label}
                </a>
              ))}
            </div>
            <SmartLink to={`/register?program=${program.slug}`} className="csub__apply">
              Apply <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </SmartLink>
          </div>
        </div>
      </nav>

      {/* ================= overview ================= */}
      <section className="csec cover" id="overview" aria-labelledby="overview-title">
        <div className="container cover__grid">
          <div className="cover__lead" data-aos="fade-up">
            <p className="eyebrow">Overview</p>
            <h2 className="sec-title" id="overview-title">{course.motto ? <>{course.motto[0]} <span className="text-accent">{course.motto[1]}</span></> : <>Why this <span className="text-accent">program.</span></>}</h2>
            <blockquote className="cover__quote">
              <Quote className="cover__quote-mark" size={44} strokeWidth={1.4} aria-hidden="true" />
              <p>{course.overview[0]}</p>
            </blockquote>
          </div>
          <div className="cover__body">
            {course.overview.slice(1).map((p, i) => (
              <p className="cover__text" key={i} data-aos="fade-up" data-aos-delay={80 + i * 80}>{p}</p>
            ))}
            <div className="cover__rule" data-aos="fade-up" data-aos-delay="240">
              <ShieldCheck size={26} strokeWidth={1.8} aria-hidden="true" />
              <p><strong>The EDSCRIPT rule</strong>{rule}</p>
            </div>
          </div>
        </div>
        {OVERVIEW_STEPS[program.slug] && (
          <ol className="container cover__steps">
            {OVERVIEW_STEPS[program.slug].map((st, i) => (
              <li className="cover__step" key={st.label} data-aos="fade-up" data-aos-delay={i * 100}>
                <figure className="cover__step-media">
                  <img src={st.src} alt={st.alt} width="1448" height="1086" loading="lazy" decoding="async" />
                </figure>
                <p className="cover__step-label">
                  <span className="cover__step-num">{String(i + 1).padStart(2, '0')}</span>
                  {st.label}
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* ================= audience ================= */}
      <section className="csec caud" id="audience" aria-labelledby="audience-title">
        <div className="container">
          <header className="sec-head" data-aos="fade-up">
            <p className="eyebrow">Who it’s for</p>
            <h2 className="sec-title" id="audience-title">{audLead} <span className="text-accent">{audAccent}</span></h2>
          </header>
          <ul className="caud__grid">
            {course.audience.map((a, i) => {
              const Icon = ICONS[a.icon] || Sparkles;
              return (
                <li className="caud__card glass" key={a.text} data-aos="fade-up" data-aos-delay={i * 90}>
                  <span className="glass__fx" aria-hidden="true" />
                  <span className="caud__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="caud__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.9} /></span>
                  <p>{a.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ================= curriculum ================= */}
      <section className="csec ccur" id="curriculum" aria-labelledby="curriculum-title">
        <div className="container ccur__grid">
          <div className="ccur__intro">
            <div className="ccur__sticky" data-aos="fade-up">
              <p className="eyebrow">What you will learn</p>
              <h2 className="sec-title" id="curriculum-title">
                {course.modules.length} modules. <span className="text-accent">One real project.</span>
              </h2>
              <p className="ccur__desc">{common.approach}.</p>
              <ul className="ccur__stats">
                <li><strong>{String(course.modules.length).padStart(2, '0')}</strong><span>Modules</span></li>
                {d.durationShort && <li><strong>{d.durationShort.split(' ')[0]}</strong><span>Weeks</span></li>}
                {d.hours && <li><strong>{d.hours.split(' ')[0]}</strong><span>Live hours</span></li>}
              </ul>
            </div>
          </div>

          <ol className="cmods">
            <span className="cmods__line" aria-hidden="true"><span className="cmods__fill" /></span>
            {course.modules.map((m, i) => (
              <li className="cmod" key={m.title} data-aos="fade-up" data-aos-delay={(i % 3) * 60}>
                <span className="cmod__dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="cmod__card glass">
                  <span className="glass__fx" aria-hidden="true" />
                  <h3 className="cmod__title">{m.title}</h3>
                  <p className="cmod__text">{m.covers}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= what you'll create ================= */}
      <section className="csec ccreate" id="create" aria-labelledby="create-title">
        <div className="container">
          <div className="ccreate__panel">
            <div className="ccreate__bg" aria-hidden="true">
              <img src={programImage(program)} alt="" loading="lazy" decoding="async" />
            </div>
            <header className="ccreate__head" data-aos="fade-up">
              <p className="eyebrow">What you will create</p>
              <h2 className="ccreate__title" id="create-title">You leave with <span>work, not notes.</span></h2>
            </header>
            <ul className="ccreate__grid">
              {course.create.map((c, i) => {
                const Icon = ICONS[c.icon] || Award;
                return (
                  <li className="ccreate__item" key={c.text} data-aos="fade-up" data-aos-delay={i * 90}>
                    <span className="ccreate__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.9} /></span>
                    <span className="ccreate__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <p>{c.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= course details ================= */}
      <section className="csec cdet" id="details" aria-labelledby="details-title">
        <div className="container">
          <header className="sec-head" data-aos="fade-up">
            <p className="eyebrow">Course details</p>
            <h2 className="sec-title" id="details-title">The <span className="text-accent">fine print.</span></h2>
          </header>
          <div className="cdet__grid">
            <dl className="cdet__sheet glass" data-aos="fade-up">
              <span className="glass__fx" aria-hidden="true" />
              {spec.map(([k, v]) => (
                <div className="cdet__row" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              {d.tools && (
                <div className="cdet__row">
                  <dt>Key tools</dt>
                  <dd>
                    <ul className="cdet__tools">
                      {d.tools.map((t) => <li key={t}><Wrench size={13} strokeWidth={2.2} aria-hidden="true" />{t}</li>)}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>

            <aside className="cdet__cta" data-aos="fade-up" data-aos-delay="120">
              <span className="cdet__cta-icon" aria-hidden="true"><ProgramIcon size={26} strokeWidth={1.8} /></span>
              <p className="cdet__cta-label">{scholarships.eyebrow}</p>
              <p className="cdet__cta-title">{scholarships.title}</p>
              <ul className="cdet__tiers">
                {scholarships.tiers.map((t) => (
                  <li key={t.name}>
                    <span className="cdet__tier-name">{t.name}</span>
                    <strong>{t.pct}%</strong>
                  </li>
                ))}
              </ul>
              <p className="cdet__cta-text">Talk to us about batches, scholarships and whether {course.name} is the right fit for you.</p>
              <p className="cdet__cta-note">{scholarships.note}</p>
              <div className="cdet__cta-actions">
                <SmartLink to={`/register?program=${program.slug}`} className="btn btn--light">
                  <span>Apply now</span>
                  <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2.4} />
                </SmartLink>
                <SmartLink to="/contact" className="btn btn--ghost-light">
                  <MessageCircle size={17} strokeWidth={2.2} aria-hidden="true" />
                  <span>Enquire</span>
                </SmartLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ================= careers ================= */}
      <section className={CAREER_IMAGES[program.slug] ? 'csec ccar ccar--media' : 'csec ccar'} id="careers" aria-labelledby="careers-title">
        <div className="container ccar__grid">
          <header className="sec-head ccar__head" data-aos="fade-up">
            <p className="eyebrow">Career and business applications</p>
            <h2 className="sec-title" id="careers-title">Where this <span className="text-accent">can take you.</span></h2>
            <p className="ccar__note">{common.careersNote}</p>
            {content.careerPaths?.courses?.[program.slug] && (
              <SmartLink to={`/career-paths#${program.slug}`} className="btn btn--outline ccar__more">
                <span>See every role and route</span>
                <ArrowRight className="btn__arrow" size={18} strokeWidth={2.4} />
              </SmartLink>
            )}
          </header>
          {CAREER_IMAGES[program.slug] ? (
          <ul className="ccar__cards" data-count={course.careers.length}>
            {course.careers.map((c, i) => {
              const role = CAREER_IMAGES[program.slug][i] || {};
              const RoleIcon = role.icon || Briefcase;
              return (
              <li className="ccar__card" key={c} data-aos="fade-up" data-aos-delay={i * 70}>
                <figure className="ccar__card-media">
                  <img src={careerImg(role.file)} alt="" width="1672" height="941" loading="lazy" decoding="async" />
                </figure>
                <p className="ccar__card-title">
                  <RoleIcon size={16} strokeWidth={2} aria-hidden="true" />
                  {c}
                </p>
              </li>
              );
            })}
          </ul>
          ) : (
          <ul className="ccar__list">
            {course.careers.map((c, i) => (
              <li className="ccar__chip glass" key={c} data-aos="fade-up" data-aos-delay={i * 60}>
                <span className="glass__fx" aria-hidden="true" />
                <Briefcase size={17} strokeWidth={2} aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          )}
        </div>
      </section>

      {/* ================= faqs ================= */}
      <section className="csec cfaq" id="faqs" aria-labelledby="faqs-title">
        <div className="container cfaq__grid">
          <header className="sec-head" data-aos="fade-up">
            <p className="eyebrow">FAQs</p>
            <h2 className="sec-title" id="faqs-title">Questions about <span className="text-accent">{course.name}.</span></h2>
            <SmartLink to="/contact" className="btn btn--outline cfaq__ask">
              <span>Ask us anything</span>
              <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2.4} />
            </SmartLink>
          </header>
          <Accordion items={course.faqs} />
        </div>
      </section>

      {/* ================= other programs ================= */}
      <section className="csec cmore" aria-labelledby="more-title">
        <div className="container">
          <header className="cmore__head" data-aos="fade-up">
            <h2 className="cmore__title" id="more-title">Explore other programs</h2>
            <SmartLink to="/programs" className="cmore__all">All programs <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" /></SmartLink>
          </header>
          <ul className="cmore__grid">
            {others.map((p, i) => {
              const Icon = programIcons[p.icon] || Video;
              return (
                <li key={p.slug} data-aos="fade-up" data-aos-delay={i * 80}>
                  <SmartLink to={`/programs/${p.slug}`} className="cmore__card glass">
                    <span className="glass__fx" aria-hidden="true" />
                    <span className="cmore__media">
                      <img src={cardImage(p)} alt="" loading="lazy" decoding="async" />
                      <span className="cmore__icon" aria-hidden="true"><Icon size={18} strokeWidth={2} /></span>
                    </span>
                    <span className="cmore__body">
                      <span className="cmore__name">{courses[p.slug].name}</span>
                      <span className="cmore__meta">{courses[p.slug].details.durationShort || 'Offline, in-centre'}</span>
                    </span>
                    <ArrowUpRight className="cmore__arrow" size={18} strokeWidth={2.4} aria-hidden="true" />
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBanner titleLine={course.cta?.[0]} titleAccent={course.cta?.[1]} />
    </div>
  );
}

/** FAQ accordion. Open state lives in data-open (not className) so AOS classes survive re-renders. */
function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <ul className="cfaq__list">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li className="cfaq__item glass" key={item.q} data-open={isOpen} data-aos="fade-up" data-aos-delay={i * 70}>
            <span className="glass__fx" aria-hidden="true" />
            <h3>
              <button
                type="button"
                className="cfaq__q"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <ChevronDown className="cfaq__chevron" size={20} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </h3>
            <div className="cfaq__panel" id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`}>
              <div><p className="cfaq__a">{item.a}</p></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
