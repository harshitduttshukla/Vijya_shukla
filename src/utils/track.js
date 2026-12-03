// Analytics-ready event interface. It sends NOTHING anywhere today.
//
// Events are dispatched as a browser CustomEvent ('shukla:track') so a future, owner-approved
// analytics integration can listen in one place. Only allow-listed event names and
// allow-listed, non-personal fields are passed: never names, phone numbers, locations,
// messages or any other quotation details.

const ALLOWED_EVENTS = new Set(['quote_form_start', 'quote_whatsapp_click', 'phone_click', 'whatsapp_click']);
const ALLOWED_FIELDS = new Set(['page_path', 'scaffolding_type', 'placement']);

export function trackEvent(name, fields = {}) {
  if (typeof window === 'undefined' || !ALLOWED_EVENTS.has(name)) return;
  const detail = { event: name, page_path: window.location.pathname };
  for (const [key, value] of Object.entries(fields)) {
    if (ALLOWED_FIELDS.has(key) && typeof value === 'string') detail[key] = value.slice(0, 60);
  }
  window.dispatchEvent(new CustomEvent('shukla:track', { detail }));
}

// One delegated listener for every Call and WhatsApp link on the site.
export function installContactClickTracking() {
  if (typeof document === 'undefined') return;
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href.startsWith('tel:')) trackEvent('phone_click');
    else if (href.includes('wa.me/')) trackEvent('whatsapp_click');
  });
}
