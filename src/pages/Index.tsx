import { useUTMCapture } from '@/hooks/useUTMCapture';
import Seo from '@/seo/Seo';
import { usePageSeo } from '@/hooks/usePageSeo';
import { useProductLines } from '@/hooks/useProductLines';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import DifferentialsSection from '@/components/DifferentialsSection';
import HowWeWorkSection from '@/components/HowWeWorkSection';
import FeaturedProductsSection from '@/components/FeaturedProductsSection';
import AboutSection from '@/components/AboutSection';
import ClientsSection from '@/components/ClientsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Borotec',
  url: 'https://borotec.com.br',
  inLanguage: 'pt-BR',
  description: 'Boroscópios e videoscópios industriais para inspeção visual remota.',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://borotec.com.br/busca?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BOROTEC',
  url: 'https://borotec.com.br/',
  logo: 'https://borotec.com.br/assets/logo-borotec.webp',
  telephone: '+55-11-2549-8212',
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+55-11-2549-8212', contactType: 'customer service', name: 'Central de atendimento', areaServed: 'BR', availableLanguage: 'Portuguese' },
    { '@type': 'ContactPoint', telephone: '+55-11-93287-6195', contactType: 'sales', areaServed: 'BR', availableLanguage: 'Portuguese', name: 'WhatsApp' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Manuel Teles Vitancos, 10 - Jardim Matarazzo',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '03814-090',
    addressCountry: 'BR',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Borotec',
  description: 'Empresa brasileira especializada em boroscópios e videoscópios industriais para inspeção visual remota de tubulações e componentes.',
  url: 'https://borotec.com.br',
  telephone: '+55-11-2549-8212',
  email: 'contato@borotec.com.br',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Manuel Teles Vitancos, 10 - Jardim Matarazzo',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '03814-090',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -23.488106,
    longitude: -46.4799263,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  paymentAccepted: 'Pix, transferência bancária, boleto, boleto faturado, cartão de crédito',
  sameAs: [
    'https://www.instagram.com/borotecindustrial/',
    'https://www.linkedin.com/company/borotec-industrial',
    'https://www.youtube.com/@Borotecindustrial',
  ],
};

const Index = () => {
  useUTMCapture();
  // O snapshot do prerender espera as linhas chegarem do Supabase — os cards
  // de todas as abas de "O que você precisa inspecionar?" precisam estar no
  // HTML para o Google ver os links. (O <Seo /> espera o próprio <head>.)
  const { loading: loadingLines } = useProductLines();

  const seo = usePageSeo('/');

  return (
    <>
      <Seo
        path="/"
        title={seo.title}
        description={seo.description}
        jsonLd={[websiteSchema, organizationSchema, localBusinessSchema]}
        ready={!loadingLines && !seo.loading}
      />
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <FeaturedProductsSection />
          <DifferentialsSection />
          <HowWeWorkSection />
          <AboutSection />
          <ClientsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
