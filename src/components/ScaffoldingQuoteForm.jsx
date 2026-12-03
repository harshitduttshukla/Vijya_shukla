import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../utils/track';

// Frontend-only quotation form. Nothing is stored or sent by the website: on submit it opens
// WhatsApp with a pre-filled message, and the customer decides whether to press Send.

export const BUSINESS_WHATSAPP = '919987317357';

// Only products and services the business actually lists on the site.
export const SCAFFOLDING_TYPES = [
  { value: 'h-frame', label: 'H-frame / MS H-frame scaffolding' },
  { value: 'cuplock', label: 'Cuplock scaffolding' },
  { value: 'aluminium-tower', label: 'Aluminium mobile tower' },
  { value: 'pipes-clamps', label: 'MS pipes and clamps' },
  { value: 'props-jacks', label: 'Props, base jacks and U-jacks' },
  { value: 'shuttering', label: 'Shuttering material' },
  { value: 'ladders', label: 'Ladders and accessories' },
  { value: 'labour', label: 'Erection & dismantling labour only' },
  { value: 'not-sure', label: 'Not sure, please advise' }
];

const NEEDS = ['Rent', 'Buy', 'Labour only'];
const DURATIONS = ['Less than 1 week', '1 to 4 weeks', '1 to 3 months', 'More than 3 months', 'Not sure yet'];

const typeLabel = (value) => SCAFFOLDING_TYPES.find((t) => t.value === value)?.label || '';

// Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6-9.
export const normaliseMobile = (raw) => {
  const digits = raw.replace(/[\s()-]/g, '').replace(/^\+?91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
};

export const buildQuoteMessage = (v) => {
  const lines = [
    'Hello Shukla Scaffolding,',
    '',
    v.need === 'Rent' ? 'I would like to request a scaffolding rental quotation.' : `I would like to request a quotation (${v.need}).`,
    '',
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.mobile}`,
    `Requirement: ${v.need}`,
    `Scaffolding Type: ${typeLabel(v.type)}`,
    `Project Location: ${v.location.trim()}`,
    `Rental Duration: ${v.duration}`,
    `Quantity / Requirements: ${v.requirements.trim()}`
  ];
  if (v.message.trim()) lines.push(`Additional Message: ${v.message.trim()}`);
  lines.push('', 'Please share the availability and quotation.', '', 'Thank you.');
  return lines.join('\n');
};

export const buildWhatsAppUrl = (values) => `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(buildQuoteMessage(values))}`;

const emptyValues = (type) => ({ name: '', mobile: '', need: 'Rent', type: type || '', location: '', duration: '', requirements: '', message: '' });

function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!normaliseMobile(v.mobile)) errors.mobile = 'Enter a valid 10-digit Indian mobile number, e.g. 98XXXXXXXX.';
  if (!v.type) errors.type = 'Please choose a scaffolding type, or “Not sure”.';
  if (v.location.trim().length < 3) errors.location = 'Please enter the project location or area.';
  if (!v.duration) errors.duration = 'Please choose the rental duration.';
  if (v.requirements.trim().length < 5) errors.requirements = 'Please add the height, length, quantity or work to be done.';
  return errors;
}

export default function ScaffoldingQuoteForm({ defaultType = '', heading = 'Request a Scaffolding Quote on WhatsApp' }) {
  const [values, setValues] = useState(() => emptyValues(defaultType));
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);
  const started = useRef(false);
  const formRef = useRef(null);

  // Prefill from a #quote-<type> link on a product page. A URL fragment is used instead of a query
  // string so search engines never see extra URL variants. Read after hydration to avoid a mismatch.
  useEffect(() => {
    const fromUrl = (window.location.hash.match(/^#quote-([a-z-]+)$/) || [])[1];
    if (fromUrl && fromUrl !== 'form' && SCAFFOLDING_TYPES.some((t) => t.value === fromUrl)) {
      setValues((prev) => ({ ...prev, type: fromUrl, need: fromUrl === 'labour' ? 'Labour only' : prev.need }));
      formRef.current?.closest('section')?.scrollIntoView({ block: 'start' });
    }
  }, []);

  const update = (field) => (event) => {
    if (!started.current) {
      started.current = true;
      trackEvent('quote_form_start', { placement: 'quote_form' });
    }
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    setOpened(false);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const url = buildWhatsAppUrl({ ...values, mobile: normaliseMobile(values.mobile) });
    trackEvent('quote_whatsapp_click', { scaffolding_type: values.type, placement: 'quote_form' });
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // pop-up blocked: open WhatsApp in this tab instead
    setOpened(true);
  };

  const field = (name) => ({
    id: `quote-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `quote-${name}-error` : undefined
  });
  const error = (name) => errors[name] && <span className="quote-error" id={`quote-${name}-error`}>{errors[name]}</span>;

  return (
    <section className="quote-form-wrap" id="quote-form" aria-labelledby="quote-form-heading">
      {/* Anchor targets for #quote-<type> links from product pages (work without JavaScript too). */}
      {SCAFFOLDING_TYPES.map((t) => <span key={t.value} id={`quote-${t.value}`} className="quote-anchor" aria-hidden="true" />)}
      <span className="eyebrow">Free Quotation</span>
      <h2 id="quote-form-heading">{heading}</h2>
      <p className="quote-intro">Fill in your site details. We reply with availability and a project-specific quotation. Fields marked * are required.</p>

      <form ref={formRef} className="quote-form" onSubmit={onSubmit} noValidate>
        <div className="quote-grid">
          <label htmlFor="quote-name">Your name *
            <input type="text" autoComplete="name" required {...field('name')} />
            {error('name')}
          </label>
          <label htmlFor="quote-mobile">Mobile number *
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" required {...field('mobile')} />
            {error('mobile')}
          </label>
          <label htmlFor="quote-need">I want to
            <select {...field('need')}>
              {NEEDS.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label htmlFor="quote-type">Scaffolding type *
            <select required {...field('type')}>
              <option value="">Select type</option>
              {SCAFFOLDING_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
            {error('type')}
          </label>
          <label htmlFor="quote-location">Project location *
            <input type="text" placeholder="e.g. Andheri East, near station" required {...field('location')} />
            {error('location')}
          </label>
          <label htmlFor="quote-duration">Rental duration *
            <select required {...field('duration')}>
              <option value="">Select duration</option>
              {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {error('duration')}
          </label>
          <label htmlFor="quote-requirements" className="quote-wide">Quantity / requirements *
            <textarea rows="3" placeholder="e.g. 4-storey building, front side 60 ft long, for painting" required {...field('requirements')} />
            {error('requirements')}
          </label>
          <label htmlFor="quote-message" className="quote-wide">Additional message (optional)
            <textarea rows="2" {...field('message')} />
          </label>
        </div>

        <p className="quote-notice">
          Pressing the button opens WhatsApp with these details typed in a message to Shukla Scaffolding (+91 99873 17357).
          Nothing is saved on this website. Your details are shared only when you press <strong>Send</strong> in WhatsApp.
        </p>
        <button type="submit" className="btn quote-submit">Request Quote on WhatsApp</button>
        <p className="quote-status" role="status" aria-live="polite">
          {opened && 'WhatsApp has opened with your message. Please press Send in WhatsApp to share it with us. If WhatsApp did not open, call +91 99873 17357.'}
        </p>
      </form>
    </section>
  );
}
