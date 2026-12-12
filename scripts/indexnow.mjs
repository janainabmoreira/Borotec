// Avisa Bing, Yandex, Seznam e Naver (protocolo IndexNow) que as páginas do sitemap mudaram.
// Grátis e sem login: a prova de dono é o arquivo public/<KEY>.txt publicado na raiz do site.
//
//   npm run indexnow            envia todas as URLs do sitemap no ar
//   import { pingIndexNow }     usado no fim do npm run deploy (falha não derruba o deploy)
//
// O Google não usa IndexNow: para ele, reenviar o sitemap e pedir indexação no Search Console.

import { pathToFileURL } from "node:url";

const HOST = "borotec.com.br";
const KEY = "aa1fcf38b32144cb653b39868c6d473e";
const SITEMAP = `https://${HOST}/sitemap.xml`;

export async function pingIndexNow() {
  const xml = await (await fetch(SITEMAP, { cache: "no-store" })).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!urls.length) throw new Error("sitemap sem URLs");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
  });
  // 200 = recebido; 202 = recebido, chave ainda em validação.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow respondeu ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
  return { status: res.status, count: urls.length };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  pingIndexNow()
    .then(({ status, count }) => console.log(`IndexNow: ${count} URLs enviadas (HTTP ${status}).`))
    .catch((e) => { console.error("IndexNow falhou:", e.message); process.exit(1); });
}
