import { useEffect, useRef, useState } from 'react';
import { MessageCircleMore, Phone, X } from 'lucide-react';
import content from '@shared/content.json';
import { SOCIAL_ICONS, whatsappHref } from './SocialIcons.jsx';
import '../styles/whatsapp.css';

const { phone } = content.footer.contact;

// Floating support button, bottom-right on every page.
// Tap it -> dark backdrop + WhatsApp + Call buttons open above it and the icon turns into a close (X).
// Numbers + WhatsApp message come from content.json -> footer.contact.
export default function WhatsAppButton({ ready }) {
  const [open, setOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const root = useRef(null);

  // close on outside tap / Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // half-transparent while the page is scrolling, back to full once scrolling stops
  useEffect(() => {
    let t;
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(t);
      t = setTimeout(() => setScrolling(false), 250);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
  }, []);

  const tab = open ? 0 : -1;

  return (
    <>
    {/* dark backdrop while the options are open; tap it to close */}
    <div className={`sfab-overlay ${open ? 'is-open' : ''}`} aria-hidden="true" onClick={() => setOpen(false)} />
    <div ref={root} className={`sfab ${ready ? 'is-ready' : ''} ${open ? 'is-open' : ''} ${scrolling && !open ? 'is-scrolling' : ''}`}>
      <ul className="sfab__menu" id="sfab-menu" aria-hidden={!open}>
        <li>
          <a
            className="sfab__item sfab__item--wa"
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tab}
            onClick={() => setOpen(false)}
          >
            <span className="sfab__tip">WhatsApp</span>
            <span className="sfab__dot" aria-hidden="true">{SOCIAL_ICONS.WhatsApp}</span>
          </a>
        </li>
        <li>
          <a
            className="sfab__item sfab__item--call"
            href={`tel:${phone.replace(/\s/g, '')}`}
            tabIndex={tab}
            onClick={() => setOpen(false)}
          >
            <span className="sfab__tip">Call us</span>
            <span className="sfab__dot" aria-hidden="true"><Phone size={20} strokeWidth={2.2} /></span>
          </a>
        </li>
      </ul>

      <button
        type="button"
        className="sfab__toggle"
        aria-expanded={open}
        aria-controls="sfab-menu"
        aria-label={open ? 'Close support options' : 'Contact support'}
        onClick={() => setOpen((o) => !o)}
      >
        {!open && <span className="sfab__pulse" aria-hidden="true" />}
        <span className="sfab__ico sfab__ico--support" aria-hidden="true"><MessageCircleMore size={24} strokeWidth={2} /></span>
        <span className="sfab__ico sfab__ico--close" aria-hidden="true"><X size={22} strokeWidth={2.4} /></span>
      </button>
    </div>
    </>
  );
}
