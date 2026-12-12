import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from '@/components/Link';
import Seo from '@/seo/Seo';
import { withBrand } from '@/seo/routes';
import { absoluteUrl } from '@/lib/urls';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  Camera, Plug2, Monitor, Droplets, Wrench,
  ChevronDown, ChevronUp, MessageCircle, SlidersHorizontal, X, Loader2,
} from 'lucide-react';
import { useWhatsAppMessage } from '@/hooks/useWhatsAppMessage';
import { useLineProducts, type LineProduct } from '@/hooks/useLineProducts';
import { useProductLines } from '@/hooks/useProductLines';
import { usePrerenderSignal } from '@/hooks/usePrerenderSignal';
import { ICON_MAP } from '@/lib/iconMap';
import { getAccentClasses } from '@/lib/accentColors';
import { MAX_SPEC_FILTERS, naturalSort, specFilterKey } from '@/lib/specFilters';
import NotFound from '@/pages/NotFound';
import { IntroText, FaqList } from '@/components/RichText';
import LinhaTGuide, { LINHA_T_SEO, LINHA_T_FAQS } from '@/content/linhaT';

// ── Config ────────────────────────────────────────────────────────────────────

type FilterKey = 'probe' | 'cable' | 'camera' | 'ip';
// Chave do grupo: um FilterKey (modo antigo) ou o label normalizado da spec.
type FilterState = Record<string, string[]>;
type FilterGroupConfig = {
  key: string;
  label: string;
  options: string[];
  valueOf: (p: LineProduct) => string | undefined;
};

const FILTER_KEYS: FilterKey[] = ['probe', 'cable', 'camera', 'ip'];
const FILTER_ICON: Record<FilterKey, typeof Camera> = { probe: Camera, cable: Plug2, camera: Monitor, ip: Droplets };
const DEFAULT_FILTER_LABELS: Record<FilterKey, string> = { probe: 'Sonda', cable: 'Cabo', camera: 'Câmera', ip: 'Proteção' };

const emptyFilters: FilterState = {};

// Linhas cujos produtos têm specs marcadas como filtro usam essas specs;
// as demais continuam nos 4 campos fixos até serem migradas no admin.
function buildFilterConfig(products: LineProduct[], filterLabels: Partial<Record<FilterKey, string>>): FilterGroupConfig[] {
  const usesSpecs = products.some(p => p.specFilters.length > 0);

  if (!usesSpecs) {
    return FILTER_KEYS.map((key) => ({
      key,
      label: filterLabels[key] || DEFAULT_FILTER_LABELS[key],
      options: naturalSort(Array.from(new Set(products.map(p => p[key]).filter(Boolean)))),
      valueOf: (p) => p[key],
    }));
  }

  // Grupos na ordem em que aparecem nos produtos; o label exibido é o primeiro visto.
  const groups = new Map<string, { label: string; values: Set<string> }>();
  products.forEach(p => p.specFilters.forEach(({ label, value }) => {
    const key = specFilterKey(label);
    if (!groups.has(key)) groups.set(key, { label, values: new Set() });
    groups.get(key)!.values.add(value);
  }));

  return Array.from(groups.entries()).slice(0, MAX_SPEC_FILTERS).map(([key, g]) => ({
    key,
    label: g.label,
    options: naturalSort(Array.from(g.values)),
    valueOf: (p) => p.specFilters.find(f => specFilterKey(f.label) === key)?.value,
  }));
}

// ── H1 — destaca a(s) última(s) palavra(s) do nome em gradiente ───────────────

function splitHeroTitle(name: string): [string, string] {
  const words = name.trim().split(/\s+/);
  if (words.length <= 1) return ['', name];
  return [words.slice(0, -1).join(' ') + ' ', words[words.length - 1]];
}

// ── Card ──────────────────────────────────────────────────────────────────────

const ProductCard = ({
  product, linePath, badge, accent, cardLabels,
}: {
  product: LineProduct; linePath: string; badge: string;
  accent: ReturnType<typeof getAccentClasses>; cardLabels: Record<FilterKey, string>;
}) => {
  const cardSpecs = FILTER_KEYS.map((key) => ({ key, icon: FILTER_ICON[key], label: cardLabels[key] }));

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:border-accent/40 hover:-translate-y-1 transition-all duration-300">
      <Link to={`${linePath}/${product.id}`} className="block relative overflow-hidden aspect-[4/3] bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 ${accent.badgeBg} backdrop-blur-sm ${accent.badgeText} text-[10px] font-bold font-heading rounded-full uppercase tracking-wide`}>
            {badge}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`${linePath}/${product.id}`}>
          <h3 className="font-heading font-bold text-base text-foreground mb-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="font-body text-xs text-foreground/55 leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {cardSpecs.map(({ icon: Icon, key, label: defaultLabel }) => {
            const label = product.specLabels?.[key] || defaultLabel;
            return (
              <div key={key} className="flex items-center gap-1.5 bg-secondary/60 rounded-lg px-2.5 py-1.5">
                <Icon className="w-3 h-3 text-cyan shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] text-foreground/40 font-body uppercase tracking-wide leading-none">{label}</p>
                  <p className="text-[11px] font-semibold font-body text-foreground truncate">{product[key]}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-2">
          <Button variant="cta" size="sm" className="flex-1 text-xs" asChild>
            <Link to={`${linePath}/${product.id}`}>Ver detalhes</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

// ── Filter group ──────────────────────────────────────────────────────────────

const FilterGroup = ({
  label, options, selected, onChange,
}: {
  label: string; options: string[]; selected: string[]; onChange: (val: string) => void;
}) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-border/40 pb-4 mb-4 last:border-b-0 last:mb-0 last:pb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-3 group text-left"
      >
        <span className="font-heading font-semibold text-sm text-foreground text-left">{label}</span>
        {open
          ? <ChevronUp className="w-4 h-4 text-foreground/40 group-hover:text-foreground transition-colors shrink-0" />
          : <ChevronDown className="w-4 h-4 text-foreground/40 group-hover:text-foreground transition-colors shrink-0" />}
      </button>
      {open && (
        <div className="flex flex-col gap-2">
          {options.map(opt => (
            <label key={opt} className="flex items-start gap-2.5 cursor-pointer group/check">
              <div className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                selected.includes(opt)
                  ? 'bg-cyan border-cyan'
                  : 'border-border/60 group-hover/check:border-cyan/50'
              }`}>
                {selected.includes(opt) && (
                  <svg className="w-2.5 h-2.5 text-charcoal" fill="currentColor" viewBox="0 0 12 12">
                    <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                )}
              </div>
              <input type="checkbox" className="sr-only" checked={selected.includes(opt)} onChange={() => onChange(opt)} />
              <span className={`font-body text-sm leading-snug transition-colors ${
                selected.includes(opt) ? 'text-foreground font-medium' : 'text-foreground/60 group-hover/check:text-foreground'
              }`}>
                {opt}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────

const LineProducts = () => {
  // Resolve pelo pathname inteiro, não por um :param nomeado — linhas soltas
  // (/linha-t) e linhas aninhadas numa seção (/termografia/linha-d) têm
  // profundidades de URL diferentes, então casar pelo `path` salvo em cada
  // linha é o que funciona pros dois formatos sem duplicar essa página.
  const { pathname } = useLocation();
  const { openWhatsApp } = useWhatsAppMessage();
  const { lines, loading: loadingLines } = useProductLines();
  const line = lines.find((l) => l.path === pathname.replace(/\/$/, ''));

  const { products, loading: loadingProducts } = useLineProducts(line?.category ?? '__none__');
  // Linha existente: o <Seo /> sinaliza o prerender. Aqui só o caso 404.
  usePrerenderSignal(!loadingLines && !line);

  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // As chaves de filtro mudam de uma linha pra outra; sem isso uma seleção
  // da linha anterior esconderia todos os produtos da nova.
  useEffect(() => { setFilters(emptyFilters); }, [line?.id]);

  const toggleFilter = (key: string, value: string) => {
    setFilters(prev => {
      const current = prev[key] ?? [];
      return {
        ...prev,
        [key]: current.includes(value) ? current.filter(v => v !== value) : [...current, value],
      };
    });
  };

  const clearFilters = () => setFilters(emptyFilters);
  const activeCount = Object.values(filters).flat().length;

  const dynamicFilterConfig = useMemo(
    () => buildFilterConfig(products, line?.filter_labels ?? {}),
    [products, line],
  );

  const filtered = useMemo(() => products.filter(p =>
    dynamicFilterConfig.every(({ key, valueOf }) => {
      const sel = filters[key] ?? [];
      if (sel.length === 0) return true;
      const v = valueOf(p);
      return v !== undefined && sel.includes(v);
    })
  ), [filters, products, dynamicFilterConfig]);

  if (!loadingLines && !line) {
    return <NotFound />;
  }

  if (!line) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-cyan animate-spin" />
      </div>
    );
  }

  const IconComponent = ICON_MAP[line.icon_name] ?? Wrench;
  // Linha T: guia, tabela, FAQ e SEO revisados vivem em src/content/linhaT.tsx
  // (o banco ainda tem dados divergentes dos catálogos).
  const isLinhaT = line.id === 'linha-t';
  const faqs = (isLinhaT ? LINHA_T_FAQS : (line.faqs ?? [])).filter(f => f?.question && f?.answer);
  const seoTitle = isLinhaT ? LINHA_T_SEO.title : line.seo_title;
  const seoDescription = isLinhaT ? LINHA_T_SEO.description : line.seo_description;
  const heroDescription = isLinhaT ? LINHA_T_SEO.heroDescription : line.hero_description;
  const accent = getAccentClasses(line.accent);
  const cardLabels = { ...DEFAULT_FILTER_LABELS, ...line.card_labels };
  // H1 descritivo: a parte do seo_title antes do primeiro " | " (ex.: "Boroscópios
  // para Máquinas e Motores"). O Google usa o H1 como nome do sitelink, e só
  // "Máquinas e Motores" não diz o que é. Sem seo_title, fica o nome da linha.
  const heroTitle = seoTitle?.split(' | ')[0]?.trim() || line.name;
  const [heroTitleStart, heroTitleEnd] = splitHeroTitle(heroTitle);

  return (
    <>
      <Seo
        path={line.path}
        title={seoTitle || withBrand(`${line.name} | ${line.badge}`)}
        description={seoDescription || heroDescription}
        ogImage={line.image_url || undefined}
        ogImageAlt={line.image_url ? `${line.badge} — ${line.name}` : undefined}
        breadcrumbs={[
          { name: line.section_name, path: `/${line.section_slug}` },
          { name: line.name, path: line.path },
        ]}
        jsonLd={[
          // Lista de TODOS os produtos da linha (não só os filtrados): diz ao
          // Google e às IAs quais modelos a página reúne, com o link de cada um.
          ...(products.length ? [{
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: heroTitle,
            numberOfItems: products.length,
            itemListElement: products.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: absoluteUrl(`${line.path}/${p.id}`),
            })),
          }] : []),
          ...(faqs.length ? [{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
            })),
          }] : []),
        ]}
        ready={!loadingProducts}
      />

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20">
          {/* Hero */}
          <section className="relative bg-charcoal py-12 md:py-20 overflow-hidden">
            <div className={`absolute top-0 right-0 w-96 h-96 ${accent.blurBg} rounded-full blur-3xl`} />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan/5 rounded-full blur-3xl" />

            <div className="relative container-wide mx-auto px-4 md:px-8">
              <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-6">
                <Link to="/" className="hover:text-cyan transition-colors">Início</Link>
                <span>/</span>
                <Link to={`/${line.section_slug}`} className="hover:text-cyan transition-colors">{line.section_name}</Link>
                <span>/</span>
                <span className="text-cyan">{line.name}</span>
              </nav>

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 ${accent.iconBg} rounded-xl flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 ${accent.iconText}`} />
                    </div>
                    <span className={`inline-flex items-center px-3 py-1 ${accent.pillBg} ${accent.pillText} text-xs font-semibold font-body rounded-full`}>
                      {line.badge}
                    </span>
                  </div>
                  <h1 className="font-heading text-3xl md:text-5xl font-black text-primary-foreground mb-3">
                    {heroTitleStart}<span className="text-gradient">{heroTitleEnd}</span>
                  </h1>
                  <p className="font-body text-base text-primary-foreground/60 max-w-2xl">
                    {heroDescription}
                  </p>
                </div>
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="shrink-0 whatsapp-btn whatsapp-linha"
                  onClick={() => { openWhatsApp(line.id); }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Falar com o Especialista
                </Button>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px glow-line" />
          </section>

          {/* Content */}
          <section className="container-wide mx-auto px-4 md:px-8 py-10">

            {/* Mobile filter toggle */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <p className="font-body text-sm text-foreground/60">
                <span className="font-semibold text-foreground">{filtered.length}</span> produto{filtered.length !== 1 ? 's' : ''}
              </p>
              {dynamicFilterConfig.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMobileFilters(true)}
                  className="flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filtros
                  {activeCount > 0 && (
                    <span className="w-5 h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {activeCount}
                    </span>
                  )}
                </Button>
              )}
            </div>

            <div className="flex gap-8">
              {/* Sidebar */}
              {dynamicFilterConfig.length > 0 && (
                <aside className="hidden lg:block w-56 shrink-0">
                  <div className="sticky top-24 bg-card border border-border rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
                        <SlidersHorizontal className="w-4 h-4 text-accent" />
                        Filtros
                      </h2>
                      {activeCount > 0 && (
                        <button onClick={clearFilters} className="text-xs text-accent hover:underline font-body">
                          Limpar ({activeCount})
                        </button>
                      )}
                    </div>
                    {dynamicFilterConfig.map(({ key, label, options }) => (
                      <FilterGroup
                        key={key}
                        label={label}
                        options={options}
                        selected={filters[key] ?? []}
                        onChange={(v) => toggleFilter(key, v)}
                      />
                    ))}
                  </div>
                </aside>
              )}

              {/* Grid */}
              <div className="flex-1 min-w-0">
                <div className="hidden lg:flex items-center justify-between mb-6">
                  <p className="font-body text-sm text-foreground/60">
                    <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
                    {filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
                  </p>
                  {activeCount > 0 && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {dynamicFilterConfig.map(({ key }) =>
                        (filters[key] ?? []).map(val => (
                          <button
                            key={`${key}-${val}`}
                            onClick={() => toggleFilter(key, val)}
                            className="flex items-center gap-1 px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full hover:bg-accent/20 transition-colors font-body"
                          >
                            {val} <X className="w-3 h-3" />
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>

                {loadingProducts ? (
                  <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 text-cyan animate-spin" />
                  </div>
                ) : filtered.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filtered.map(p => (
                      <ProductCard key={p.id} product={p} linePath={line.path} badge={line.badge} accent={accent} cardLabels={cardLabels} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p className="font-heading font-bold text-lg text-foreground/50 mb-2">
                      {products.length === 0 ? 'Nenhum produto cadastrado nesta linha ainda' : 'Nenhum produto com esses filtros'}
                    </p>
                    {products.length > 0 && (
                      <>
                        <p className="font-body text-sm text-foreground/30 mb-6">
                          Tente remover algumas seleções.
                        </p>
                        <Button variant="outline" size="sm" onClick={clearFilters}>
                          Limpar filtros
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {(isLinhaT || line.intro || faqs.length > 0) && (
            <section className="bg-charcoal py-12 md:py-16">
              <div className={`container-wide mx-auto px-4 md:px-8 ${isLinhaT ? 'max-w-6xl' : 'max-w-4xl'}`}>
                {isLinhaT && <LinhaTGuide onWhatsApp={() => openWhatsApp(line.id)} />}
                {!isLinhaT && line.intro && (
                  <>
                    <h2 className="font-heading text-2xl md:text-3xl font-black text-primary-foreground mb-6">
                      Como escolher na {line.badge}
                    </h2>
                    <IntroText text={line.intro} />
                  </>
                )}
                {faqs.length > 0 && (
                  <div className={isLinhaT || line.intro ? 'mt-12' : ''}>
                    <h2 className="font-heading text-2xl md:text-3xl font-black text-primary-foreground mb-6">
                      Perguntas frequentes
                    </h2>
                    <FaqList faqs={faqs} />
                  </div>
                )}
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>

      {/* Mobile filter drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[85vw] max-w-sm bg-card border-l border-border overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading font-bold text-foreground flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-accent" />
                Filtros
              </h2>
              <button onClick={() => setShowMobileFilters(false)} className="text-foreground/50 hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            {dynamicFilterConfig.map(({ key, label, options }) => (
              <FilterGroup
                key={key}
                label={label}
                options={options}
                selected={filters[key] ?? []}
                onChange={(v) => toggleFilter(key, v)}
              />
            ))}
            <div className="flex gap-3 mt-6">
              {activeCount > 0 && (
                <Button variant="outline" size="sm" onClick={clearFilters} className="flex-1">
                  Limpar ({activeCount})
                </Button>
              )}
              <Button variant="cta" size="sm" onClick={() => setShowMobileFilters(false)} className="flex-1">
                Ver {filtered.length} produto{filtered.length !== 1 ? 's' : ''}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LineProducts;
