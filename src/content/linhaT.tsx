import { Link } from '@/components/Link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

// Conteúdo da Linha T (Tubulações e Dutos) mantido no código: guia de escolha,
// tabela comparativa e FAQ revisados contra os catálogos oficiais
// (CATALOGO BT-1000.pdf e CATALOGO BT-1001.pdf, IC-3007, no Drive da Borotec,
// e BT-H3.pdf, enviado em 14/12/2026).
//
// Enquanto este arquivo existir, a página /linha-t/ usa estes textos no lugar
// de intro, FAQ, hero_description, seo_title e seo_description do Supabase,
// que têm dados divergentes dos catálogos (cabo "de aço inox", "21 a 30 m",
// "Ø6 a Ø10 mm, cabo até 150 m"). Ao corrigir o banco, este override pode sair.
//
// Regra: não deduzir diâmetro mínimo de tubulação a partir do diâmetro da
// cabeça e não estender o IP68 ao equipamento inteiro. O que não está nos
// catálogos ou diverge entre fontes fica como "Consulte a equipe técnica".

const CONSULTE = 'Consulte a equipe técnica';

const BT1000 = 'boroscopio-para-inspecao-em-tubulacao-10-a-120-metros-borotec-bt-1000';
const BT1001 = 'boroscopio-de-inspecao-360-para-tubulacoes-ate-30-metros-bt-1001';
const BTH3 = 'boroscopio-industrial-360-para-tubulacoes-borotec-bt-h3';

export const LINHA_T_SEO = {
  title: 'Boroscópio para Inspeção de Tubulações e Dutos | BOROTEC',
  description:
    'Compare os boroscópios BT-1000 (até 120 m), BT-1001 (câmera dupla 360°) e BT-H3 (até 180 m) para inspeção de tubulações. Veja como escolher e peça orçamento.',
  heroDescription:
    'Boroscópios para inspeção interna de tubulações, redes e dutos sem desmontagem: o cabo de fibra de vidro é empurrado pela abertura da linha e a câmera grava a inspeção para o relatório.',
};

export const LINHA_T_FAQS = [
  {
    question: 'Qual o comprimento de cabo da Linha T?',
    answer:
      'O BT-1000 é fornecido com cabo de 10, 30, 50, 100 ou 120 metros. O BT-1001 é fornecido com cabo de 20 ou 30 metros, e o BT-H3, com 60, 100, 120, 150 ou 180 metros.',
  },
  {
    question: 'Qual o menor diâmetro de tubulação que os modelos inspecionam?',
    answer:
      'Depende da cabeça escolhida (17 ou 23 mm no BT-1000, 23 mm no BT-1001, 25 ou 50 mm no BT-H3), das curvas e do estado interno da linha, por isso não é o mesmo número do diâmetro da cabeça. Informe o diâmetro interno, a menor abertura de acesso e as curvas para a equipe técnica confirmar.',
  },
  {
    question: 'O boroscópio pode entrar em tubulação com água?',
    answer:
      'A cabeça de câmera dos três modelos tem proteção IP68, segundo os catálogos. A proteção do monitor e dos demais componentes deve ser confirmada com a equipe técnica.',
  },
  {
    question: 'Dá para gravar a inspeção para o relatório?',
    answer:
      'Sim. Os três modelos gravam foto (JPG) e vídeo (AVI): o BT-1000 e o BT-1001 em 1080p no cartão SD, e o BT-H3 em 1296p no cartão SD ou em pen drive. As imagens servem para laudos e relatórios de manutenção.',
  },
  {
    question: 'Qual a diferença entre o BT-1000, o BT-1001 e o BT-H3?',
    answer:
      'O BT-1000 é indicado para percursos longos, com cabo de até 120 m, cabeça de 17 ou 23 mm e monitor de 4,3". O BT-1001 tem câmera dupla com visão 360° da parede, cabeça de 23 mm, cabo de 20 ou 30 m e monitor de 7". O BT-H3 é para os percursos mais longos, com cabo de 60 a 180 m, contador de metragem, câmeras de 25 ou 50 mm (inclusive rotativa 360°) e monitor de 10".',
  },
];

type Row = {
  id: string;
  model: string;
  application: string;
  length: string;
  head: string;
  cable: string;
  view: string;
  protection: string;
  pipeRange: string;
};

const ROWS: Row[] = [
  {
    id: BT1000,
    model: 'BT-1000',
    application: 'Percursos longos em redes de esgoto, sistemas hidráulicos e dutos industriais',
    length: '10, 30, 50, 100 ou 120 m',
    head: 'Aço inoxidável, Ø 17 mm ou 23 mm, câmera 1080p, LEDs com ajuste de intensidade',
    cable: 'Fibra de vidro, Ø 5 mm, rígido (cabo de empurrar)',
    view: 'Câmera única, ângulo de visão de 110°',
    protection: 'IP68 na cabeça de câmera',
    pipeRange: CONSULTE,
  },
  {
    id: BT1001,
    model: 'BT-1001',
    application: 'Esgoto, drenagem, tubos de pressão e dutos em que é preciso ver toda a parede interna',
    length: '20 ou 30 m',
    head: 'Aço inoxidável, Ø 23 mm, rotativa, câmera dupla 1080p',
    cable: 'Fibra de vidro, Ø 6 mm, rígido (cabo de empurrar)',
    view: 'Câmera dupla com visão 360° da parede',
    protection: 'IP68 na cabeça de câmera',
    pipeRange: CONSULTE,
  },
  {
    id: BTH3,
    model: 'BT-H3',
    application: 'Percursos muito longos em tubulações, drenos, esgoto e dutos, com metragem para o laudo',
    length: '60, 100, 120, 150 ou 180 m',
    head: 'Ø 25 mm fixa, Ø 50 mm fixa ou Ø 50 mm rotativa 360°, vídeo 1296p, zoom 8x',
    cable: 'Fibra de vidro, Ø 9 mm, rígido (cabo de empurrar), com contador de metragem',
    view: 'Câmera fixa (110°) ou rotativa 360° por joystick',
    protection: 'IP68 na cabeça de câmera',
    pipeRange: CONSULTE,
  },
];

const COLUMNS: { key: keyof Row; label: string }[] = [
  { key: 'application', label: 'Aplicação indicada' },
  { key: 'length', label: 'Comprimento do cabo' },
  { key: 'head', label: 'Cabeça (câmera)' },
  { key: 'cable', label: 'Cabo' },
  { key: 'view', label: 'Tipo de visão' },
  { key: 'protection', label: 'Proteção' },
  { key: 'pipeRange', label: 'Diâmetro de tubulação' },
];

const CHECKLIST: { title: string; text: string }[] = [
  {
    title: 'Diâmetro interno e menor abertura de acesso',
    text: 'Meça o diâmetro interno da linha e a menor passagem do caminho (registro, redução, tampa de inspeção). É a menor abertura que define se a cabeça entra e passa.',
  },
  {
    title: 'Distância real até o trecho a inspecionar',
    text: 'Considere o percurso do cabo desde o ponto de entrada, com as curvas, e não a distância em linha reta. Escolha um comprimento com folga.',
  },
  {
    title: 'Curvas, derivações e obstáculos',
    text: 'Conte as curvas e informe o tipo (90°, 45°, raio curto ou longo), as derivações e se há incrustação, raízes ou sedimentos. Cada curva aumenta o esforço para empurrar o cabo.',
  },
  {
    title: 'Ambiente e proteção necessária',
    text: 'Informe se a linha tem água, lama, produtos químicos, temperatura alta ou se fica em área classificada. A proteção IP68 dos catálogos vale para a cabeça de câmera.',
  },
  {
    title: 'Visão, iluminação e registro',
    text: 'Defina se basta olhar para a frente ou se é preciso ver a parede em volta (visão 360°), se a linha é escura ou de cor escura e se as imagens vão para laudo.',
  },
];

const LinhaTGuide = ({ onWhatsApp }: { onWhatsApp: () => void }) => (
  <div className="space-y-12">
    {/* Guia de escolha */}
    <div>
      <h2 className="font-heading text-2xl md:text-3xl font-black text-primary-foreground mb-4">
        Como escolher uma câmera para inspeção de tubulações industriais?
      </h2>
      <p className="font-body text-base md:text-lg text-primary-foreground/80 leading-relaxed mb-4">
        <strong className="text-primary-foreground">Resposta curta:</strong> escolha pelo diâmetro interno e pela menor
        abertura de acesso, pela distância real até o trecho a inspecionar e pela quantidade de curvas. Para percursos
        longos, avalie o BT-1000 (cabo de até 120 m). Quando for preciso ver toda a parede interna em uma passagem,
        avalie o BT-1001 (câmera dupla com visão 360°, cabo de 20 ou 30 m). Acima de 120 m, avalie o BT-H3 (cabo de
        até 180 m).
      </p>
      <p className="font-body text-base text-primary-foreground/70 leading-relaxed mb-6">
        Antes de pedir a cotação, levante estas cinco informações:
      </p>
      <ol className="space-y-4 list-decimal pl-5 marker:text-cyan marker:font-bold">
        {CHECKLIST.map(item => (
          <li key={item.title} className="font-body text-base text-primary-foreground/70 leading-relaxed pl-1">
            <strong className="text-primary-foreground">{item.title}.</strong> {item.text}
          </li>
        ))}
      </ol>
    </div>

    {/* Quando cada modelo */}
    <div>
      <h3 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground mb-4">
        Quando avaliar cada modelo
      </h3>
      <div className="space-y-4 font-body text-base text-primary-foreground/70 leading-relaxed">
        <p>
          <Link to={`/linha-t/${BT1000}`} className="text-cyan font-semibold hover:underline">BT-1000</Link>:
          quando o trecho fica longe do ponto de entrada, com cabo de 10 a 120 m, e a linha permite a cabeça de 17 mm
          ou de 23 mm. É a opção para redes de esgoto, sistemas hidráulicos e dutos industriais em que o comprimento
          pesa mais que a visão lateral.
        </p>
        <p>
          <Link to={`/linha-t/${BT1001}`} className="text-cyan font-semibold hover:underline">BT-1001</Link>:
          quando o objetivo é examinar a parede interna (trincas, corrosão, juntas, solda) sem girar a sonda a cada
          metro. A câmera dupla mostra a parede em volta, com cabeça de 23 mm e cabo de 20 ou 30 m.
        </p>
        <p>
          <Link to={`/linha-t/${BTH3}`} className="text-cyan font-semibold hover:underline">BT-H3</Link>:
          quando o percurso é longo demais para o BT-1000, com cabo de 60 a 180 m e contador de metragem digital. Tem
          câmeras de 25 mm ou 50 mm, inclusive uma de 50 mm rotativa 360° comandada por joystick, e monitor de 10".
        </p>
        <p>
          <strong className="text-primary-foreground">Encaminhe para avaliação técnica</strong> quando o diâmetro
          interno ou a menor abertura não forem conhecidos, quando o percurso passar de 180 m ou tiver muitas curvas
          seguidas, em área classificada, com temperatura alta ou produtos químicos, e sempre que a inspeção for para
          laudo com exigência de medição.
        </p>
      </div>
    </div>

    {/* Tabela comparativa */}
    <div>
      <h3 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground mb-2">
        Comparativo dos modelos da Linha T
      </h3>
      <p className="font-body text-sm text-primary-foreground/50 mb-5">
        Dados dos catálogos oficiais BT-1000, BT-1001 e BT-H3. Clique no modelo para ver a ficha completa.
      </p>
      <table className="w-full block md:table font-body text-sm border-collapse">
        <caption className="sr-only">Comparativo dos boroscópios BT-1000, BT-1001 e BT-H3 da Linha T</caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-primary-foreground/15 text-left">
            <th scope="col" className="py-3 pr-4 font-heading font-bold text-primary-foreground">Modelo</th>
            {COLUMNS.map(c => (
              <th key={c.key} scope="col" className="py-3 pr-4 font-heading font-bold text-primary-foreground">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="block md:table-row-group space-y-4 md:space-y-0">
          {ROWS.map(r => (
            <tr key={r.id} className="block md:table-row rounded-xl md:rounded-none border md:border-0 md:border-b border-primary-foreground/15 p-4 md:p-0 align-top">
              <th scope="row" className="block md:table-cell py-1 md:py-4 pr-4 text-left align-top">
                <Link to={`/linha-t/${r.id}`} className="font-heading text-lg md:text-base font-black text-cyan hover:underline whitespace-nowrap">
                  {r.model}
                </Link>
              </th>
              {COLUMNS.map(c => (
                <td
                  key={c.key}
                  data-label={c.label}
                  className="block md:table-cell py-1.5 md:py-4 pr-4 align-top text-primary-foreground/75 before:content-[attr(data-label)] before:block before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-primary-foreground/40 md:before:content-none"
                >
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="font-body text-sm text-primary-foreground/50 mt-4 leading-relaxed">
        Nos cards dos produtos, “Sonda: Rígida” se refere ao cabo de fibra de vidro, que é empurrado pela tubulação; a
        cabeça da câmera é de aço inoxidável no BT-1000 e no BT-1001. O diâmetro de tubulação que cada modelo atende não é igual ao diâmetro da
        cabeça: depende das curvas e da menor abertura, por isso é confirmado pela equipe técnica.
      </p>

      <div className="mt-6 rounded-2xl border border-cyan/30 bg-cyan/5 p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
        <p className="font-body text-base text-primary-foreground/80 leading-relaxed">
          <strong className="text-primary-foreground">Vai pedir orçamento?</strong> Informe o diâmetro interno, a
          distância até o trecho e as curvas da tubulação. Com esses dados, a equipe técnica indica o modelo e o
          comprimento de cabo.
        </p>
        <Button variant="whatsapp" size="lg" className="shrink-0 whatsapp-btn whatsapp-linha" onClick={onWhatsApp}>
          <MessageCircle className="w-5 h-5" />
          Enviar dados da tubulação
        </Button>
      </div>
    </div>

    {/* Alternativa para outra aplicação */}
    <div className="rounded-2xl border border-primary-foreground/10 p-5 md:p-6">
      <h3 className="font-heading text-lg font-bold text-primary-foreground mb-2">
        Outra aplicação: robôs de inspeção (Linha R)
      </h3>
      <p className="font-body text-base text-primary-foreground/70 leading-relaxed">
        Para tubulações de grande porte e ambientes de difícil acesso, em que empurrar um cabo não é viável, veja os
        robôs de inspeção da{' '}
        <Link to="/linha-r" className="text-cyan font-semibold hover:underline">Linha R — Acesso Autônomo em Dutos</Link>.
      </p>
    </div>

    <p className="font-body text-base text-primary-foreground/70 leading-relaxed">
      Para entender as técnicas de inspeção, leia o guia{' '}
      <Link
        to="/blog/como-inspecionar-tubulacoes-industriais-sem-desmontagem-tecnicas-equipamentos-e-"
        className="text-cyan hover:underline"
      >
        como inspecionar tubulações industriais sem desmontagem
      </Link>.
    </p>
  </div>
);

export default LinhaTGuide;
