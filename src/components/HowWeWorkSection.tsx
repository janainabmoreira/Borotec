import { Repeat, BadgeCheck, CreditCard, Landmark, MapPin, MessageCircle } from 'lucide-react';
import { AnimateOnScroll } from '@/hooks/useScrollAnimation';

// Informações confirmadas pelo Felipe Fossato no questionário de 14/12/2026.
// Não acrescentar frete grátis, prazos ou serviços sem nova confirmação.
const items = [
  {
    icon: Repeat,
    title: 'Venda e aluguel',
    description: 'Compre o equipamento ou alugue para uma inspeção pontual. Consulte a disponibilidade do modelo.',
  },
  {
    icon: BadgeCheck,
    title: 'Calibração com certificado',
    description: 'Calibração própria de detectores de gás, com emissão de certificado.',
  },
  {
    icon: CreditCard,
    title: 'Formas de pagamento',
    description: 'Pix, transferência, boleto à vista, boleto faturado para CNPJ e cartão em até 12x.',
  },
  {
    icon: Landmark,
    title: 'Órgãos públicos e licitações',
    description: 'Atendemos indústrias, prestadores de serviço, órgãos públicos e licitações, e também pessoa física.',
  },
  {
    icon: MapPin,
    title: 'Demonstração em São Paulo',
    description: 'Visite nosso endereço no Jardim Matarazzo e veja o equipamento funcionando. Agende pelo WhatsApp.',
  },
  {
    icon: MessageCircle,
    title: 'Orçamento no mesmo dia',
    description: 'Você explica a sua aplicação e indicamos as opções certas para o seu investimento, com resposta no mesmo dia.',
  },
];

interface Props {
  /** Título menor quando a seção aparece dentro de outra página (ex.: contato). */
  compact?: boolean;
}

const HowWeWorkSection = ({ compact = false }: Props) => {
  return (
    <section className={`${compact ? 'pb-16 md:pb-24 px-4 md:px-8' : 'section-padding'} bg-charcoal relative overflow-hidden`}>
      <div className="relative container-wide mx-auto">
        <AnimateOnScroll animation="fade-up" className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan/10 text-cyan border border-cyan/20 font-heading font-semibold text-sm rounded-full mb-4">
            Como trabalhamos
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-black text-primary-foreground mb-4">
            Compra, aluguel e <span className="text-gradient">calibração</span>
          </h2>
          <p className="font-body text-base md:text-lg text-primary-foreground/60 max-w-3xl mx-auto">
            Condições flexíveis para empresas, órgãos públicos e profissionais de todo o Brasil.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {items.map((item, index) => (
            <AnimateOnScroll key={item.title} animation="fade-up" delay={index * 80}>
              <div className="flex items-start gap-4 p-6 bg-navy-dark/50 rounded-2xl border border-primary-foreground/10 hover:border-cyan/30 transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-cyan/10 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-primary-foreground mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
