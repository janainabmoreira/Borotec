// Edge Function "gsc": lê o Google Search Console para a aba Google do admin.
//
// Segredos (Supabase → Edge Functions → Secrets, ou `supabase secrets set`):
//   GSC_SERVICE_ACCOUNT  conteúdo inteiro do JSON da conta de serviço do Google
//   GSC_SITE_URL         propriedade do Search Console, ex.: sc-domain:borotec.com.br
//                        ou https://borotec.com.br/ (exatamente como aparece lá)
// SUPABASE_URL e SUPABASE_ANON_KEY já existem em toda Edge Function.
//
// Só responde a quem está logado no admin (token de usuário do Supabase).
// A chave do Google fica só aqui no servidor; o navegador nunca a vê.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

type ServiceAccount = { client_email: string; private_key: string; token_uri?: string };

const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const VERIFY_SCOPE = "https://www.googleapis.com/auth/siteverification";
const cachedTokens = new Map<string, { token: string; exp: number }>();

async function googleToken(sa: ServiceAccount, scope = GSC_SCOPE): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const cached = cachedTokens.get(scope);
  if (cached && cached.exp - 60 > now) return cached.token;
  const tokenUri = sa.token_uri ?? "https://oauth2.googleapis.com/token";
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope,
    aud: tokenUri,
    iat: now,
    exp: now + 3600,
  }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${header}.${claim}`));
  const res = await fetch(tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${b64url(sig)}`,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) throw new Error(`google_auth: ${data.error_description ?? data.error ?? res.status}`);
  cachedTokens.set(scope, { token: data.access_token, exp: now + (data.expires_in ?? 3600) });
  return data.access_token;
}

// Verificação do domínio pela própria conta de serviço (TXT no DNS), para quando o
// Search Console não aceita adicioná-la como usuária. Ações: "verify_token" devolve o
// valor do TXT; "verify" confirma e torna a conta de serviço proprietária verificada.
async function siteVerification(sa: ServiceAccount, site: string, action: string) {
  const domain = site.replace(/^sc-domain:/, "").replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const token = await googleToken(sa, VERIFY_SCOPE);
  const resource = { site: { type: "INET_DOMAIN", identifier: domain } };
  const url = action === "verify_token"
    ? "https://www.googleapis.com/siteVerification/v1/token"
    : "https://www.googleapis.com/siteVerification/v1/webResource?verificationMethod=DNS_TXT";
  const body = action === "verify_token" ? { ...resource, verificationMethod: "DNS_TXT" } : resource;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) return json({ error: "erro_verificacao", detail: data?.error?.message ?? String(res.status) }, 502);
  return json(action === "verify_token"
    ? { domain, txt: data.token, sa: sa.client_email }
    : { ok: true, domain, owners: data.owners ?? [] });
}

type Row = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

async function query(token: string, site: string, body: Record<string, unknown>): Promise<Row[]> {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body) },
  );
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message ?? String(res.status);
    throw new Error(res.status === 403 ? `sem_permissao: ${msg}` : `gsc: ${msg}`);
  }
  return data.rows ?? [];
}

const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const shift = (d: string, days: number) => {
  const t = new Date(d + "T00:00:00Z");
  t.setUTCDate(t.getUTCDate() + days);
  return t.toISOString().slice(0, 10);
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  // 1. Só usuário logado no admin.
  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const { data: userData, error: userErr } = await sb.auth.getUser();
  if (userErr || !userData?.user) return json({ error: "nao_autenticado" }, 401);

  // 2. Configuração.
  const raw = Deno.env.get("GSC_SERVICE_ACCOUNT");
  const site = Deno.env.get("GSC_SITE_URL");
  if (!raw || !site) return json({ error: "nao_configurado" }, 503);
  let sa: ServiceAccount;
  try { sa = JSON.parse(raw); } catch { return json({ error: "nao_configurado", detail: "GSC_SERVICE_ACCOUNT não é um JSON válido" }, 503); }

  // 3. Período pedido e período anterior do mesmo tamanho.
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { /* corpo vazio */ }
  if (body.action === "add_site") {
    // Depois de verificar, a conta de serviço precisa incluir a propriedade na própria lista do Search Console.
    try {
      const token = await googleToken(sa, "https://www.googleapis.com/auth/webmasters");
      const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}`, {
        method: "PUT", headers: { Authorization: `Bearer ${token}` },
      });
      return json({ ok: res.ok, status: res.status, detail: res.ok ? "" : await res.text() }, res.ok ? 200 : 502);
    } catch (e) { return json({ error: "erro_verificacao", detail: e instanceof Error ? e.message : String(e) }, 502); }
  }
  if (body.action === "verify_token" || body.action === "verify") {
    try { return await siteVerification(sa, site, body.action); }
    catch (e) { return json({ error: "erro_verificacao", detail: e instanceof Error ? e.message : String(e) }, 502); }
  }
  const { startDate, endDate } = body;
  if (!isDate(startDate) || !isDate(endDate) || startDate > endDate) return json({ error: "periodo_invalido" }, 400);
  const days = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86400000) + 1;
  if (days > 500) return json({ error: "periodo_invalido" }, 400);
  const prevEnd = shift(startDate, -1);
  const prevStart = shift(prevEnd, -(days - 1));

  try {
    const token = await googleToken(sa);
    const base = { type: "web", dataState: "all" };
    const [totals, prevTotals, byDate, queries, pages] = await Promise.all([
      query(token, site, { ...base, startDate, endDate }),
      query(token, site, { ...base, startDate: prevStart, endDate: prevEnd }),
      query(token, site, { ...base, startDate, endDate, dimensions: ["date"], rowLimit: 1000 }),
      query(token, site, { ...base, startDate, endDate, dimensions: ["query"], rowLimit: 1000 }),
      query(token, site, { ...base, startDate, endDate, dimensions: ["page"], rowLimit: 200 }),
    ]);
    const pick = (r: Row) => ({ clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position });
    const empty = { clicks: 0, impressions: 0, ctr: 0, position: 0 };
    const q = queries.map((r) => ({ query: r.keys?.[0] ?? "", ...pick(r) }));
    return json({
      site,
      period: { startDate, endDate, prevStart, prevEnd },
      totals: totals[0] ? pick(totals[0]) : empty,
      prevTotals: prevTotals[0] ? pick(prevTotals[0]) : empty,
      byDate: byDate.map((r) => ({ date: r.keys?.[0] ?? "", ...pick(r) })),
      topQueries: q.slice(0, 100),
      // Buscas "quase lá": posição 4–20 com impressões, ordenadas por impressões.
      opportunities: q.filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= 5)
        .sort((a, b) => b.impressions - a.impressions).slice(0, 30),
      topPages: pages.map((r) => ({ page: r.keys?.[0] ?? "", ...pick(r) })),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return json({ error: msg.startsWith("sem_permissao") ? "sem_permissao" : "erro_google", detail: msg }, 502);
  }
});
