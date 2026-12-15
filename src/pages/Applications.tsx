import { Link } from '@/components/Link';
import Seo from '@/seo/Seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { usePageSeo } from '@/hooks/usePageSeo';
import { useWhatsAppMessage } from '@/hooks/useWhatsAppMessage';
import { absoluteUrl } from '@/lib/urls';
import { SECTORS, type SectorEntry } from '@/content/setores';
import NotFound from '@/pages/NotFound';

// Hub das páginas de aplicação (pedido do Felipe no questionário de 14/12/2026:
// "criar uma aba de aplicações", pelo menos uma por família). As páginas vêm de
// src/content/setores/index.ts; família sem aplicação publicada mostra só o
// convite para falar com um especialista, sem texto inventado.

const FAMILIES: { name: SectorEntry['family']; path: string; text: string }[] = [
  { name: 'Boroscópios', path: '/boroscopios', text: 'Boroscópios, videoscópios, câmeras para poços e robôs de inspeção.' },
  { name: 'Termografia', path: '/termografia', text: 'Câmeras termográficas e câmera acústica.' },
  { name: 'Detectores de Gás', path: '/detector-de-gas', text: 'Detectores de gás portáteis, fixos e móveis.' },
];

const Applications = () => {
  const seo = usePageSeo('/aplicacoes');
  const { openWhatsApp } = useWhatsAppMessage();

  // Desativada em /admin → Páginas: mostra a 404 (noindex).
  if (seo.hidden) return <NotFound />;

  const jsonLd = [{
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Aplicações BOROTEC',
    numberOfItems: SECTORS.length,
    itemListElement: SECTORS.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${s.content.h1Start}${s.content.h1End}`,
      url: absoluteUrl(s.content.path),
    })),
  }];

  return (
    <>
      <Seo
        path="/aplicacoes"
        title={seo.title}
        description={seo.description}
        ready={!seo.loading}
        breadcrumbs={[{ name: 'Aplicações', path: '/aplicacoes' }]}
        jsonLd={jsonLd}
      />
      <div className="min-h-screen bg-charcoal">
        <Header />

        <main className="pt-20">
          <section className="relative bg-charcoal py-16 md:py-24 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative container-wide mx-auto px-4 md:px-8">
              <div className="max-w-3xl">
                <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-6">
                  <Link to="/" className="hover:text-cyan transition-colors">Início</Link>
                  <span>/</span>
                  <span className="text-cyan">Aplicações</span>
                </nav>
                <h1 className="font-heading text-4xl md:text-5xl font-black text-primary-foreground mb-6">
                  Aplicações dos <span className="text-gradient">nossos equipamentos</span>
                </h1>
                <p className="font-body text-lg text-primary-foreground/60">
                  Cada setor tem riscos e exigências próprias. Aqui você encontra guias por aplicação,
                  com o que inspecionar ou medir, as normas envolvidas e os modelos indicados.
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-px glow-line" />
          </section>

          <section className="section-padding bg-charcoal">
            <div className="container-wide mx-auto space-y-14">
              {FAMILIES.map((family) => {
                const sectors = SECTORS.filter((s) => s.family === family.name);
                return (
                  <div key={family.name}>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
                      <div>
                        <h2 className="font-heading text-2xl md:text-3xl font-black text-primary-foreground">{family.name}</h2>
                        <p className="font-body text-sm text-primary-foreground/60 mt-1">{family.text}</p>
                      </div>
                      <Link to={family.path} className="inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:underline">
                        Ver produtos <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sectors.map((s) => (
                        <Link
                          key={s.content.path}
                          to={s.content.path}
                          className="group p-6 bg-navy-dark/50 rounded-2xl border border-primary-foreground/10 hover:border-cyan/30 hover:-translate-y-1 transition-all duration-300"
                        >
                          <span className="inline-flex items-center px-3 py-1 bg-accent/15 text-accent text-xs font-semibold font-body rounded-full mb-3">
                            {s.content.badge}
                          </span>
                          <h3 className="font-heading font-bold text-lg text-primary-foreground mb-2 group-hover:text-cyan transition-colors">
                            {s.content.h1Start}{s.content.h1End}
                          </h3>
                          <p className="font-body text-sm text-primary-foreground/60 leading-relaxed mb-4">{s.summary}</p>
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-cyan">
                            Ver aplicação <ArrowRight className="w-4 h-4" />
                          </span>
                        </Link>
                      ))}

                      {sectors.length === 0 && (
                        <div className="p-6 rounded-2xl border border-dashed border-primary-foreground/15 md:col-span-2 lg:col-span-3">
                          <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
                            Novos guias de aplicação de {family.name.toLowerCase()} em breve. Enquanto isso, conte para a
                            gente qual é o seu processo e indicamos o equipamento certo para a sua inspeção.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 md:p-8 text-center">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground mb-3">
                  Não encontrou a sua aplicação?
                </h2>
                <p className="font-body text-primary-foreground/70 mb-6 max-w-2xl mx-auto">
                  Explique o seu processo e o que precisa inspecionar ou medir. Indicamos as opções certas para o seu
                  investimento, com resposta no mesmo dia.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="whatsapp" size="lg" onClick={() => openWhatsApp('geral')}>
                    <MessageCircle className="w-5 h-5" />
                    Falar com especialista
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

export default Applications;
