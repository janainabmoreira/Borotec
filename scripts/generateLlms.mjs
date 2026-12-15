// Gera o dist/llms.txt (guia do site para IAs, formato llmstxt.org) a partir do
// que está ativo no Supabase na hora do build: linhas, produtos e posts do blog.
// Se o Supabase não responder, devolve null e o build mantém o public/llms.txt.

const SITE = "https://borotec.com.br";

const HEADER = `# BOROTEC Industrial

> Empresa brasileira de equipamentos para inspeção industrial: boroscópios e videoscópios, câmeras para poço artesiano, câmeras telescópicas, robôs de inspeção, câmeras termográficas, câmera acústica e detectores de gás (portáteis monogás e multigás e fixos). Atende indústrias em todo o Brasil, com suporte técnico e orçamento pelo WhatsApp.

- Endereço: R. Manuel Teles Vitancos, 10 – Jardim Matarazzo, São Paulo/SP, CEP 03814-090
- Central de atendimento: (11) 2549-8212
- Celular / WhatsApp: (11) 93287-6195
- E-mail: vendas@borotec.com.br
- Horário: segunda a quinta, 8h às 18h; sexta, 8h às 17h
`;

const SECTIONS = [
  { slug: "boroscopios", title: "Boroscópios e câmeras de inspeção", index: "Boroscópios industriais: todas as linhas" },
  { slug: "termografia", title: "Termografia e câmera acústica", index: "Câmeras termográficas: todas as linhas" },
  { slug: "detector-de-gas", title: "Detectores de gás", index: "Detectores de gás: monogás, multigás e fixos" },
];

const url = (p) => `${SITE}/${String(p).replace(/^\/+|\/+$/g, "")}/`.replace(/\/+$/, "/");
const clean = (s, max = 170) => {
  const t = String(s ?? "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, "")}…` : t;
};

export async function buildLlmsTxt({ supabaseUrl, supabaseAnonKey }) {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  const headers = { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` };
  const get = async (q) => {
    const r = await fetch(`${supabaseUrl}/rest/v1/${q}`, { headers });
    if (!r.ok) throw new Error(`${q.split("?")[0]}: HTTP ${r.status}`);
    return r.json();
  };

  let lines, products, posts, hidden;
  try {
    [lines, products, posts, hidden] = await Promise.all([
      get("product_lines?select=name,badge,path,section_slug,category,seo_description,sort_order&active=eq.true&order=sort_order.asc"),
      get("products?select=id,name,category,seo_description,description&active=eq.true&order=name.asc"),
      get("blog_posts?select=id,title,excerpt,date&active=eq.true&order=date.desc"),
      get("page_seo?select=path&hidden=eq.true").catch(() => []),
    ]);
  } catch (err) {
    console.warn(`[llms] Supabase indisponível (${err.message}) — mantendo public/llms.txt.`);
    return null;
  }

  const out = [HEADER];
  let productCount = 0;
  for (const sec of SECTIONS) {
    const secLines = lines.filter((l) => String(l.section_slug ?? "").replace(/^\/+|\/+$/g, "") === sec.slug);
    if (!secLines.length) continue;
    out.push(`## ${sec.title}\n`);
    out.push(`- [${sec.index}](${url(sec.slug)})`);
    for (const l of secLines) {
      out.push(`- [${l.badge}: ${l.name}](${url(l.path)}): ${clean(l.seo_description)}`);
    }
    out.push("");
    for (const l of secLines) {
      const items = products.filter((p) => p.category === l.category);
      if (!items.length) continue;
      out.push(`### ${l.badge}: ${l.name}\n`);
      for (const p of items) {
        out.push(`- [${p.name}](${url(`${l.path}/${p.id}`)}): ${clean(p.seo_description || p.description)}`);
        productCount++;
      }
      out.push("");
    }
  }

  out.push("## Aplicações\n");
  if (!hidden.some((h) => h.path === "/aplicacoes")) out.push(`- [Todas as aplicações](${url("aplicacoes")})`);
  out.push(`- [Detector de gás para saneamento e ETE](${url("detector-de-gas/saneamento-e-ete")}): gases (H2S, metano, O2, CO, cloro), limites da NR-15 e NR-33 e detectores indicados para redes de esgoto, elevatórias e ETEs.`);
  out.push("");

  out.push("## Guias técnicos (blog)\n");
  for (const p of posts) out.push(`- [${p.title}](${url(`blog/${p.id}`)}): ${clean(p.excerpt)}`);
  out.push(`- [Todos os artigos](${url("blog")})`);
  out.push("");

  out.push("## Empresa\n");
  out.push(`- [Sobre a BOROTEC](${url("sobre")})`);
  out.push(`- [Contato e orçamento](${url("contato")})`);
  out.push("");

  console.log(`[llms] dist/llms.txt: ${lines.length} linhas, ${productCount} produtos, ${posts.length} posts`);
  return out.join("\n");
}
