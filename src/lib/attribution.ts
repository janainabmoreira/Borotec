// Origem da visita (de onde a pessoa veio), lida UMA vez, na chegada, antes
// do React montar. Antes, cada página lia a URL por conta própria e só em 3
// páginas; quem chegava por uma página de linha e depois navegava perdia a
// origem (o SPA descarta a query), e o Google Ads, que só manda ?gclid=,
// virava "direto" (visto em 10/12/2026 nos leads da Ravmec).
//
// Regra (último clique não direto):
// 1. UTMs na URL → valem as UTMs.
// 2. gclid / gbraid / wbraid → google / cpc (Google Ads).
// 3. Veio de outro site → buscador: <buscador> / organico; rede social:
//    <rede> / social; resto: <domínio> / referencia.
// 4. Nada disso → mantém a origem já guardada; sem nenhuma, direto / direto.
//
// Guardado em localStorage 'borotec_utms' (lido pelo page view, pelos
// formulários e pelo WhatsApp) e o gclid em sessionStorage 'borotec_gclid'.

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
export type UTMData = Record<(typeof UTM_KEYS)[number], string>;

export const UTM_STORAGE_KEY = 'borotec_utms';
export const GCLID_STORAGE_KEY = 'borotec_gclid';

const EMPTY: UTMData = { utm_source: '', utm_medium: '', utm_campaign: '', utm_term: '', utm_content: '' };

const SEARCH_ENGINES: [RegExp, string][] = [
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)yahoo\./, 'yahoo'],
  [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)ecosia\.org$/, 'ecosia'],
  [/(^|\.)yandex\./, 'yandex'],
];

const SOCIAL: [RegExp, string][] = [
  [/(^|\.)(instagram\.com|l\.instagram\.com)$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.com|m\.facebook\.com|l\.facebook\.com)$/, 'facebook'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'linkedin'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'x'],
  [/(^|\.)whatsapp\.com$/, 'whatsapp'],
];

const OWN_HOST = /(^|\.)borotec\.com\.br$/;

function safeGet(storage: Storage, key: string): string | null {
  try { return storage.getItem(key); } catch { return null; }
}
function safeSet(storage: Storage, key: string, value: string) {
  try { storage.setItem(key, value); } catch { /* armazenamento indisponível */ }
}

export function readStoredUtms(): UTMData | null {
  const raw = safeGet(localStorage, UTM_STORAGE_KEY);
  if (!raw) return null;
  try { return { ...EMPTY, ...JSON.parse(raw) }; } catch { return null; }
}

export function readStoredGclid(): string {
  return safeGet(sessionStorage, GCLID_STORAGE_KEY) || '';
}

/** Origem a partir da URL e do referrer; null quando não há sinal novo. */
export function detectSource(search: string, referrer: string): UTMData | null {
  const params = new URLSearchParams(search);

  if (UTM_KEYS.some((k) => params.get(k))) {
    const out = { ...EMPTY };
    UTM_KEYS.forEach((k) => { out[k] = params.get(k) ?? ''; });
    // UTM sem source, mas com gclid: é anúncio do Google.
    if (!out.utm_source && (params.get('gclid') || params.get('gbraid') || params.get('wbraid'))) {
      out.utm_source = 'google';
      out.utm_medium = out.utm_medium || 'cpc';
    }
    return out;
  }

  if (params.get('gclid') || params.get('gbraid') || params.get('wbraid')) {
    return { ...EMPTY, utm_source: 'google', utm_medium: 'cpc' };
  }

  let host = '';
  try { host = referrer ? new URL(referrer).hostname.toLowerCase() : ''; } catch { host = ''; }
  // Vindo do próprio site (ou do mesmo endereço, como o preview local): não é origem nova.
  const ownHost = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  if (!host || OWN_HOST.test(host) || host === ownHost) return null;

  for (const [re, name] of SEARCH_ENGINES) if (re.test(host)) return { ...EMPTY, utm_source: name, utm_medium: 'organico' };
  for (const [re, name] of SOCIAL) if (re.test(host)) return { ...EMPTY, utm_source: name, utm_medium: 'social' };
  return { ...EMPTY, utm_source: host.replace(/^www\./, ''), utm_medium: 'referencia' };
}

let captured = false;

/** Roda uma vez por carregamento de página, antes do React. */
export function captureAttribution() {
  if (captured || typeof window === 'undefined') return;
  captured = true;

  const params = new URLSearchParams(window.location.search);
  const gclid = params.get('gclid') || params.get('gbraid') || params.get('wbraid');
  if (gclid) safeSet(sessionStorage, GCLID_STORAGE_KEY, gclid);

  const detected = detectSource(window.location.search, document.referrer);
  if (detected) safeSet(localStorage, UTM_STORAGE_KEY, JSON.stringify(detected));
  else if (!readStoredUtms()) safeSet(localStorage, UTM_STORAGE_KEY, JSON.stringify({ ...EMPTY, utm_source: 'direto', utm_medium: 'direto' }));
}
