import { BrainCircuit, Megaphone, Mic, PenLine, Smartphone, Video } from 'lucide-react';
import cardFilm from '@assets/images/program-new-1.webp';
import cardPodcast from '@assets/images/program-new-2.webp';
import cardBrand from '@assets/images/program-new-3.webp';
import cardMarketing from '@assets/images/program-new-4.webp';
import cardSocial from '@assets/images/program-new-5.webp';
import course1 from '@assets/images/course-1.webp';
import course2 from '@assets/images/course-2.webp';
import course3 from '@assets/images/course-3.webp';
import course4 from '@assets/images/course-4.webp';
import course5 from '@assets/images/course-5.webp';

// Program images are picked up from assets/images/programs by file name
// (see content.json → programs.items[].image)
const images = import.meta.glob('@assets/images/programs/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' });
export const imageFor = (file) => {
  const key = Object.keys(images).find((k) => k.endsWith(`/${file}`));
  return key ? images[key] : undefined;
};

// Current programme pictures (home cards + programme detail pages), keyed by slug
const PROGRAM_IMAGES = {
  'ai-filmmaking': cardFilm,
  podcasting: cardPodcast,
  'brand-storytelling': cardBrand,
  'digital-marketing': cardMarketing,
  'social-media-content-creation': cardSocial,
};
export const programImage = (p) => PROGRAM_IMAGES[p.slug] || imageFor(p.image);

// Course card pictures (home page course cards + "other programs" cards), keyed by slug
const CARD_IMAGES = {
  'ai-filmmaking': course1,
  podcasting: course2,
  'brand-storytelling': course3,
  'digital-marketing': course4,
  'social-media-content-creation': course5,
};
export const cardImage = (p) => CARD_IMAGES[p.slug] || programImage(p);

export const programIcons = {
  video: Video,
  megaphone: Megaphone,
  smartphone: Smartphone,
  pen: PenLine,
  mic: Mic,
  brain: BrainCircuit,
};
