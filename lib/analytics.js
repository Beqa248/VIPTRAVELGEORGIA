export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
export const META_ID = '1875317330264755';
export const META_CONSENT = 'vtg-meta-ads-v1';
export function publicPage() { return typeof window !== 'undefined' && !/^\/(?:en\/|ka\/|ru\/|he\/)?(?:admin|api)(?:\/|$)/.test(location.pathname); }
export function consent(key) { try { return localStorage.getItem(key) || 'unset'; } catch { return 'unset'; } }
export function initMeta() {
  if (!publicPage() || !window.__vtgMetaAllowed) return;
  if (!window.__vtgMeta) {
    if (!window.fbq) {
      const f = function() { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      window.fbq = window._fbq = f;
      const script = document.createElement('script');
      script.async = true; script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
    window.fbq('consent', 'grant');
    window.fbq('set', 'autoConfig', false, META_ID);
    window.fbq('init', META_ID);
    window.__vtgMeta = true;
  } else if (window.__vtgMetaRevoked) window.fbq('consent', 'grant');
  window.__vtgMetaRevoked = false;
}
export function track(event, kind) {
  if (!publicPage()) return;
  try {
    if (GA_ID && !window['ga-disable-'+GA_ID] && window.__vtgGA && consent('vtg-analytics') === 'yes') {
      const params = {page_location:location.origin+location.pathname,page_referrer:'',page_title:document.title};
      if (['contact','tour','transfer','custom_tour'].includes(kind)) params.inquiry_type=kind;
      window.gtag('event',event,params);
    }
  } catch {}
  try {
    if (!window.__vtgMetaAllowed || !window.__vtgMeta || typeof window.fbq !== 'function') return;
    const names = {page_view:'PageView',view_content:'ViewContent',generate_lead:'Lead',whatsapp_click:'Contact',phone_click:'Contact',email_click:'Contact',tour_search:'Search',planner_request:'Contact'};
    if (names[event]) {
      const params = {};
      if (event === 'generate_lead' && ['contact','tour','transfer','custom_tour'].includes(kind)) params.content_category=kind;
      if (event.endsWith('_click') || event === 'planner_request') params.contact_method=event === 'planner_request' ? 'whatsapp' : event.replace('_click','');
      window.fbq('track', names[event], params);
    }
    if (event === 'planner_generated') window.fbq('trackCustom', 'ItineraryGenerated');
  } catch {}
}
