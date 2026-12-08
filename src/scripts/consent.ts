/**
 * Consent-gated analytics. Google Analytics is not requested, and no cookie is set, until the visitor accepts.
 * Never sent to analytics: contact messages or any free text.
 */
const KEY = 'archive:analytics-consent';
const INTERNAL = 'archive:internal'; // set to "1" in your own browser to exclude your visits

const banner = document.getElementById('consent') as HTMLElement | null;
const gaId = banner?.dataset.gaId;
const analyticsHost = banner?.dataset.analyticsHost;
const disableKey = `ga-disable-${gaId}` as const;
let consent = read(KEY);

function read(k: string): string | null { try { return localStorage.getItem(k); } catch { return null; } }
function write(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* storage may be blocked; choice then lasts one page */ } }

export {}; // makes this a module so the global augmentation below is legal
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...a: unknown[]) => void;
    __gaLoaded?: boolean;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function loadAnalytics() {
  if (!gaId || location.hostname !== analyticsHost || read(INTERNAL) === '1') return;
  window[disableKey] = false;
  if (window.__gaLoaded) return;
  window.__gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
}

function clearAnalyticsCookies() {
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0]?.trim();
    if (name && (name === '_ga' || name.startsWith('_ga_') || name === '_gid')) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      if (location.hostname === analyticsHost) document.cookie = `${name}=; Max-Age=0; path=/; domain=${analyticsHost}; SameSite=Lax`;
    }
  }
}

function setOffset() {
  const h = banner && !banner.hidden ? banner.offsetHeight + 8 : 0;
  document.documentElement.style.setProperty('--bottom-ui', `${h}px`);
}

function show(focus = false) {
  if (!banner) return;
  banner.hidden = false;
  setOffset();
  if (focus) (banner.querySelector('button') as HTMLButtonElement | null)?.focus();
}
function hide() { if (banner) banner.hidden = true; setOffset(); }

if (read(INTERNAL) === '1') hide();
else if (consent === 'granted') loadAnalytics();
else if (consent !== 'denied') show();

banner?.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
  b.addEventListener('click', () => {
    const choice = b.dataset.consent as 'granted' | 'denied';
    consent = choice;
    write(KEY, choice);
    hide();
    if (choice === 'granted') loadAnalytics();
    else {
      window[disableKey] = true;
      clearAnalyticsCookies();
    }
  }),
);
document.querySelectorAll('[data-open-consent]').forEach((el) => el.addEventListener('click', () => show(true)));
window.addEventListener('resize', setOffset);

function track(name?: string) {
  if (name && consent === 'granted' && window.__gaLoaded && !window[disableKey]) {
    window.gtag('event', name, { page_path: location.pathname });
  }
}

// Send an event name and page path only.
document.addEventListener('click', (e) => {
  const t = (e.target as Element | null)?.closest<HTMLElement>('[data-track], a[href^="mailto:"]');
  if (t) track(t.dataset.track ?? 'contact_email_click');
});
document.addEventListener('archive:track', (e) => {
  track((e as CustomEvent<string>).detail);
});
