import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ClipboardCheck, Loader2, MessagesSquare, RotateCcw, Search } from 'lucide-react';
import content from '@shared/content.json';
import Field from '../Field.jsx';
import '../../styles/contact.css';

const { programs } = content;
const { admissions: adm } = content.home;
const INTERESTS = [...programs.items.map((p) => [p.slug, p.title]), ...adm.extraInterests.map((x) => [x.value, x.label])];
const STEP_ICONS = [Search, MessagesSquare, ClipboardCheck];

const EMPTY = { name: '', email: '', phone: '', interest: '', purpose: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;
const NAME_RE = /^\p{L}[\p{L}\s.'-]*$/u; // letters, spaces, . ' -
const validPhone = (v) => PHONE_RE.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15;

// mirrors the server's checks (server/index.js, /api/enquiry)
function validate(v) {
  const e = {};
  if (v.name.trim().length < 2 || !NAME_RE.test(v.name.trim())) e.name = 'Please enter your name (letters only).';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.trim() && !validPhone(v.phone.trim())) e.phone = 'Please enter a valid phone number (10–15 digits).';
  if (!INTERESTS.some(([slug]) => slug === v.interest)) e.interest = 'Please choose an option.';
  if (!adm.purposes.includes(v.purpose)) e.purpose = 'Please choose an option.';
  const m = v.message.trim().length;
  if (m > 0 && m < 10) e.message = 'Please write a little more (at least 10 characters), or leave it empty.';
  return e;
}

// 07 / Admissions: three steps + the enquiry form (posts to /api/enquiry, which emails the team)
export default function HomeAdmissions() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverError, setServerError] = useState('');

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      setStatus('sent');
      setValues(EMPTY);
    } catch (err) {
      setStatus('error');
      setServerError(err.message === 'Failed to fetch' ? 'Could not reach the server. Please try again.' : err.message);
    }
  };

  return (
    <section className="hm-adm" id="admissions" aria-labelledby="hm-adm-title">
      <div className="container hm-adm__grid">
        <div className="hm-adm__intro" data-aos="fade-up">
          <p className="eyebrow">{adm.eyebrow}</p>
          <h2 className="sec-title" id="hm-adm-title">
            {adm.title} <span className="text-accent">{adm.titleAccent}</span>
          </h2>
          <p className="sec-sub">{adm.text}</p>
          <ol className="hm-adm__steps">
            {adm.steps.map((s, i) => {
              const Icon = STEP_ICONS[i] || ClipboardCheck;
              return (
                <li className="hm-adm__step" key={s}>
                  <span className="hm-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.9} /></span>
                  <span>
                    <span className="hm-adm__step-num">Step {String(i + 1).padStart(2, '0')}</span>
                    <span className="hm-adm__step-title">{s}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="contact__card glass" data-aos="fade-up" data-aos-delay="150">
          <span className="glass__fx" aria-hidden="true" />
          <h3 className="contact__card-title">{adm.formTitle}</h3>

          {status === 'sent' ? (
            <div className="contact__success" role="status">
              <CheckCircle2 size={44} strokeWidth={1.8} aria-hidden="true" />
              <h3>{adm.successTitle}</h3>
              <p>{adm.successText}</p>
              <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>
                <RotateCcw size={16} strokeWidth={2.2} aria-hidden="true" /> Send another
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={submit} noValidate>
              <div className="contact__row">
                <Field id="name" label="Full name" autoComplete="name" value={values.name} onChange={update} error={errors.name} />
                <Field id="email" label="Email address" type="email" autoComplete="email" value={values.email} onChange={update} error={errors.email} />
              </div>
              <Field id="phone" label="Phone / WhatsApp (optional)" type="tel" autoComplete="tel" value={values.phone} onChange={update} error={errors.phone} />
              <div className="contact__row">
                <Field id="interest" label={adm.interestLabel} as="select" value={values.interest} onChange={update} error={errors.interest}>
                  <option value="" disabled>Choose one</option>
                  {INTERESTS.map(([slug, title]) => <option key={slug} value={slug}>{title}</option>)}
                </Field>
                <Field id="purpose" label={adm.purposeLabel} as="select" value={values.purpose} onChange={update} error={errors.purpose}>
                  <option value="" disabled>Choose one</option>
                  {adm.purposes.map((p) => <option key={p} value={p}>{p}</option>)}
                </Field>
              </div>
              <Field id="message" label={adm.goalsLabel} as="textarea" rows={4} value={values.message} onChange={update} error={errors.message} />

              {/* honeypot: hidden from people, bots fill it in */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
              </div>

              {status === 'error' && <p className="contact__error" role="alert">{serverError}</p>}

              <button type="submit" className="btn btn--primary contact__submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><Loader2 className="contact__spin" size={18} aria-hidden="true" /> Sending…</>
                ) : (
                  <>{adm.submitLabel} <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2.4} /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
