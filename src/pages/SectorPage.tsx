import { useEffect, useMemo, useState } from 'react';
import { Link } from '@/components/Link';
import Seo from '@/seo/Seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { FaqList } from '@/components/RichText';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useProductLines } from '@/hooks/useProductLines';
import { useWhatsAppMessage } from '@/hooks/useWhatsAppMessage';
import { absoluteUrl } from '@/lib/urls';
import type { SectorContent } from '@/content/setores/types';

// Página de setor/aplicação (ex.: /detector-de-gas/saneamento-e-ete): texto
// fixo no código (src/content/setores) + cards dos produtos indicados, lidos
// do Supabase para nome, foto e descrição ficarem iguais às fichas.

type CardProduct = { id: string; name: string; description: string; image: string; href: string };

function useSectorProducts(ids: string[]) {
  const { lines, loading: loadingLines } = useProductLines();
  const [rows, setRows] = useState<{ id: string; name: string; description: string | null; image_url: string | null; category: string }[] | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!isSupabaseConfigured || !ids.length) { setRows([]); return; }
    let cancelled = false;
    supabase
      .from('products')
      .select('id,name,description,image_url,category')
      .in('id', ids)
      .eq('active', true)
      .then(({ data }) => { if (!cancelled) setRows(data ?? []); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const byId = useMemo(() => {
    const map = new Map<string, CardProduct>();
    for (const r of rows ?? []) {
      const line = lines.find((l) => l.category === r.category);
      if (!line) continue;
      map.set(r.id, {
        id: r.id,
        name: r.name,
        description: r.description ?? '',
        image: r.image_url ?? '',
        href: `${line.path}/${r.id}`,
      });
    }
    return map;
  }, [rows, lines]);

  return { byId, loading: rows === null || loadingLines };
}

const SectorPage = ({ content }: { content: SectorContent }) => {
  const { openWhatsApp } = useWhatsAppMessage();
  const allIds = content.productGroups.flatMap((g) => g.ids);
  const { byId, loading } = useSectorProducts(allIds);
  const listed = allIds.map((id) => byId.get(id)).filter((p): p is CardProduct => !!p);

  const jsonLd = [
    ...(listed.length ? [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${content.h1Start}${content.h1End}`,
      numberOfItems: listed.length,
      itemListElement: listed.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: absoluteUrl(p.href) })),
    }] : []),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
      })),
    },
  ];

  return (
    <>
      <Seo
        path={content.path}
        title={content.seoTitle}
        description={content.seoDescription}
        ogImage={listed[0]?.image || undefined}
        breadcrumbs={[...content.breadcrumbs]}
        jsonLd={jsonLd}
        ready={!loading}
      />

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20">
          {/* Hero */}
          <section className="relative bg-charcoal py-12 md:py-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan/5 rounded-full blur-3xl" />
            <div className="relative container-wide mx-auto px-4 md:px-8">
              <nav className="flex flex-wrap items-center gap-2 text-sm text-primary-foreground/50 mb-6">
                <Link to="/" className="hover:text-cyan transition-colors">Início</Link>
                {content.breadcrumbs.map((b, i) => (
                  <span key={b.path} className="flex items-center gap-2">
                    <span>/</span>
                    {i === content.breadcrumbs.length - 1
                      ? <span className="text-cyan">{b.name}</span>
                      : <Link to={b.path} className="hover:text-cyan transition-colors">{b.name}</Link>}
                  </span>
                ))}
              </nav>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <span className="inline-flex items-center px-3 py-1 bg-accent/15 text-accent text-xs font-semibold font-body rounded-full mb-3">
                    {content.badge}
                  </span>
                  <h1 className="font-heading text-3xl md:text-5xl font-black text-primary-foreground mb-3">
                    {content.h1Start}<span className="text-gradient">{content.h1End}</span>
                  </h1>
                  <p className="font-body text-base text-primary-foreground/60 max-w-2xl">{content.heroDescription}</p>
                </div>
                <Button variant="whatsapp" size="lg" className="shrink-0" onClick={() => openWhatsApp('hero')}>
                  <MessageCircle className="w-5 h-5" />
                  Falar com especialista
                </Button>
              </div>
            </div>
          </section>

          {/* Conteúdo do setor */}
          <section className="bg-charcoal py-12 md:py-16 border-t border-primary-foreground/5">
            <div className="container-wide mx-auto px-4 md:px-8 max-w-4xl">
              {content.body}
            </div>
          </section>

          {/* Produtos indicados */}
          <section className="py-12 md:py-16 bg-background">
            <div className="container-wide mx-auto px-4 md:px-8 space-y-12">
              {content.productGroups.map((g) => {
                const items = g.ids.map((id) => byId.get(id)).filter((p): p is CardProduct => !!p);
                if (!items.length) return null;
                return (
                  <div key={g.title}>
                    <h2 className="font-heading text-2xl md:text-3xl font-black text-foreground mb-2">{g.title}</h2>
                    <p className="font-body text-base text-foreground/60 mb-6 max-w-3xl">{g.text}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {items.map((p) => (
                        <Link key={p.id} to={p.href} className="group bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:border-accent/40 hover:-translate-y-1 transition-all duration-300">
                          <div className="relative overflow-hidden aspect-[4/3] bg-secondary">
                            <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="p-5">
                            <h3 className="font-heading font-bold text-base text-foreground mb-2 group-hover:text-accent transition-colors">{p.name}</h3>
                            <p className="font-body text-xs text-foreground/55 leading-relaxed line-clamp-3 mb-3">{p.description}</p>
                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                              Ver ficha <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FAQ + CTA */}
          <section className="bg-charcoal py-12 md:py-16">
            <div className="container-wide mx-auto px-4 md:px-8 max-w-4xl">
              <h2 className="font-heading text-2xl md:text-3xl font-black text-primary-foreground mb-6">Perguntas frequentes</h2>
              <FaqList faqs={content.faqs} />
              <div className="mt-12 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 md:p-8 text-center">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground mb-3">{content.ctaTitle}</h2>
                <p className="font-body text-primary-foreground/70 mb-6 max-w-2xl mx-auto">{content.ctaText}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="whatsapp" size="lg" onClick={() => openWhatsApp('geral')}>
                    <MessageCircle className="w-5 h-5" />
                    Pedir orçamento pelo WhatsApp
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/contato">Enviar formulário</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SectorPage;
