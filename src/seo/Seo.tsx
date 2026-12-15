import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { usePrerenderSignal } from '@/hooks/usePrerenderSignal';
import { absoluteUrl, absoluteAssetUrl } from '@/lib/urls';
import { DEFAULT_OG_IMAGE } from '@/seo/routes';

export interface Crumb {
  name: string;
  path: string;
}

interface SeoProps {
  /** Rota da página ("/linha-t"); vira canonical e og:url absolutos com barra final. */
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article' | 'product';
  noindex?: boolean;
  /** Trilha SEM o "Início" (adicionado automaticamente). Gera o BreadcrumbList. */
  breadcrumbs?: Crumb[];
  jsonLd?: object[];
  /** Metas extras com property (ex.: article:published_time). */
  extraMeta?: { property: string; content: string }[];
  /**
   * Quando o conteúdo visível da página depende de dados assíncronos, passe
   * `false` até eles chegarem — o prerender só tira o snapshot quando isto é
   * true E o Helmet já gravou no <head> o title e o canonical desta página.
   */
  ready?: boolean;
}

/**
 * Único ponto onde as páginas públicas definem <head>: title, description,
 * canonical (sempre um só), Open Graph, Twitter e JSON-LD.
 *
 * Também resolve a corrida que fazia o HTML pré-renderizado sair com o
 * <head> da home: o evento `app-rendered` só é disparado depois que o title
 * e o canonical desta rota estão de fato no document.head.
 */
// O Google corta títulos acima de ~60 caracteres e descrições acima de ~160.
// Títulos e resumos vêm do admin/Supabase, então o ajuste é feito aqui:
// tira o sufixo de marca de títulos longos e encurta a descrição numa palavra.
const BRAND_SUFFIX = /\s*[|–-]\s*BOROTEC(?: Industrial)?\s*$/i;
const MAX_TITLE = 60;
const MAX_DESC = 158;

export function fitTitle(t: string): string {
  if (t.length <= MAX_TITLE) return t;
  const bare = t.replace(BRAND_SUFFIX, '');
  return bare.length > 0 ? bare : t;
}

export function fitDescription(d: string): string {
  const clean = d.replace(/\s+/g, ' ').trim();
  if (clean.length <= MAX_DESC + 2) return clean;
  const cut = clean.slice(0, MAX_DESC);
  const sentence = cut.lastIndexOf('. ');
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]$/, '') + '…';
}

const Seo = ({
  path,
  title: rawTitle,
  description: rawDescription,
  ogTitle,
  ogDescription,
  ogImage: rawOgImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  ogType = 'website',
  noindex = false,
  breadcrumbs,
  jsonLd = [],
  extraMeta = [],
  ready = true,
}: SeoProps) => {
  const title = fitTitle(rawTitle);
  const ogImage = rawOgImage === DEFAULT_OG_IMAGE ? DEFAULT_OG_IMAGE : absoluteAssetUrl(rawOgImage);
  const description = fitDescription(rawDescription);
  const canonical = absoluteUrl(path);
  const breadcrumbSchema = breadcrumbs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: 'Início', path: '/' }, ...breadcrumbs].map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      }
    : null;

  const schemas = breadcrumbSchema ? [...jsonLd, breadcrumbSchema] : jsonLd;
  const schemaJson = schemas.map((s) => JSON.stringify(s));

  // O prerender só tira o snapshot depois que o Helmet aplicou ESTE head:
  // título, canonical e os JSON-LD atuais. Sem conferir os schemas, uma lista
  // que chega depois (ex.: ItemList dos produtos da linha) ficava de fora.
  const key = `${title}|${canonical}|${schemaJson.join('').length}`;
  const [committedKey, setCommittedKey] = useState<string | null>(null);
  usePrerenderSignal(ready && committedKey === key);

  const handleCommit = () => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"][data-rh]'), (el) => el.textContent ?? '');
    const schemasOk = schemaJson.every((j) => scripts.includes(j));
    if (document.title === title && link?.href === canonical && schemasOk) setCommittedKey(key);
  };
  const finalOgTitle = ogTitle ?? title;
  const finalOgDescription = ogDescription ?? description;

  return (
    <Helmet onChangeClientState={handleCommit}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:site_name" content="BOROTEC Industrial" />
      <meta property="og:title" content={finalOgTitle} />
      <meta property="og:description" content={finalOgDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      {ogImage === DEFAULT_OG_IMAGE && <meta property="og:image:width" content="1200" />}
      {ogImage === DEFAULT_OG_IMAGE && <meta property="og:image:height" content="630" />}
      {ogImageAlt && <meta property="og:image:alt" content={ogImageAlt} />}
      <meta property="og:locale" content="pt_BR" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalOgTitle} />
      <meta name="twitter:description" content={finalOgDescription} />
      <meta name="twitter:image" content={ogImage} />
      {extraMeta.map((m) => (
        <meta key={m.property} property={m.property} content={m.content} />
      ))}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">{schemaJson[i]}</script>
      ))}
    </Helmet>
  );
};

export default Seo;
