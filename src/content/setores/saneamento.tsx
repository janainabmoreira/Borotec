import { Link } from '@/components/Link';
import type { SectorContent } from './types';

// Página de setor: detector de gás para saneamento e ETE.
// Limites conferidos em 12/12/2026:
// - NR-15, Anexo 11, Quadro 1 (gás sulfídrico 8 ppm; cloro 0,8 ppm; amônia
//   20 ppm; monóxido de carbono 39 ppm) e Quadro 2 (fator de desvio);
// - NR-33 (Portaria MTP 1.690/2022): itens 33.5.15.2 a 33.5.15.6 e o modelo de
//   PET (O2 entre 19,5% e 23%, inflamáveis abaixo de 10% do LIE);
// - NIOSH Pocket Guide (H2S: densidade relativa 1,19, IDLH 100 ppm).
// Não citar serviços da Borotec (calibração, aluguel, prazos) sem confirmação.

const P = {
  bt810: 'detector-monogas-portatil-bt-810-h2s-co-o2-ou-inflamaveis',
  g90: 'detector-multigas-portatil-bt-g90-4-gases-130-g',
  a119: 'detector-multigas-portatil-bt-a119-com-bomba-4-gases',
  gp400: 'detector-multigas-portatil-bt-gp400-com-bomba-embutida',
  bt319: 'detector-multigas-portatil-bt319-com-bomba-de-succao-ate-8-gases',
  s400m: 'detector-de-gas-movel-bt-s400m-espaco-confinado-com-camera',
  s400: 'detector-de-gas-fixo-bt-s400-ate-4-gases',
  s100: 'detector-de-gas-fixo-bts100-para-gases-inflamaveis-e-toxico',
  bt204: 'detector-de-gas-solar-bt-204-com-camera',
};

const MULTI = '/detector-de-gas/linha-multigas/detector-multigas-portatil';
const MONO = '/detector-de-gas/linha-monogas/detector-monogas-portatil';
const FIXO = '/detector-de-gas/linha-fixa/detector-de-gas-fixo';

const h2 = 'font-heading text-2xl md:text-3xl font-black text-primary-foreground mb-4';
const p = 'font-body text-base text-primary-foreground/70 leading-relaxed';
const strong = 'text-primary-foreground';
const a = 'text-cyan font-semibold hover:underline';
const th = 'text-left font-heading font-bold text-primary-foreground bg-primary-foreground/5 px-3 py-2 border border-primary-foreground/10';
const td = 'px-3 py-2 border border-primary-foreground/10 text-primary-foreground/70 align-top';

const GASES = [
  { gas: 'Sulfeto de hidrogênio (H2S)', onde: 'Esgoto bruto, gradeamento, elevatórias, digestores e redes coletoras', limite: '8 ppm (média) e valor máximo de 16 ppm, NR-15' },
  { gas: 'Metano (CH4), inflamável', onde: 'Redes coletoras, poços de visita, digestores e biogás', limite: 'Abaixo de 10% do LIE para entrada (modelo de PET da NR-33)' },
  { gas: 'Oxigênio (O2)', onde: 'Falta de O2 em poços, tanques, galerias e reservatórios fechados', limite: 'Entre 19,5% e 23% (NR-33)' },
  { gas: 'Monóxido de carbono (CO)', onde: 'Motores, geradores e bombas a combustão perto de espaços fechados', limite: '39 ppm, NR-15' },
  { gas: 'Cloro (Cl2)', onde: 'Casa de química e desinfecção em ETAs e ETEs', limite: '0,8 ppm, NR-15' },
  { gas: 'Amônia (NH3)', onde: 'Tratamento de lodo e efluentes com nitrogênio', limite: '20 ppm, NR-15' },
];

const body = (
  <div className="space-y-12">
    <div>
      <h2 className={h2}>Por que o saneamento precisa de detector de gás</h2>
      <p className={`${p} mb-4`}>
        Redes de esgoto, elevatórias, poços de visita, tanques e digestores reúnem as condições para os três riscos
        atmosféricos mais comuns da indústria: <strong className={strong}>gás tóxico, gás inflamável e falta de
        oxigênio</strong>. A decomposição da matéria orgânica sem ar gera sulfeto de hidrogênio (H2S) e metano, e o
        próprio processo consome o oxigênio do ambiente. Como esses locais costumam ser espaços confinados, a{' '}
        <Link to="/blog/nr-33-espaco-confinado-detector-de-gas" className={a}>NR-33</Link> exige a avaliação da
        atmosfera antes da entrada e o monitoramento contínuo durante o trabalho.
      </p>
      <p className={p}>
        O H2S é o caso mais crítico: é mais pesado que o ar (densidade relativa de 1,19, segundo o NIOSH), se acumula no
        fundo de poços e valas, e o cheiro de ovo podre desaparece justamente quando a concentração sobe. Veja os
        detalhes no guia <Link to="/blog/detector-de-h2s-gas-sulfidrico" className={a}>Detector de H2S</Link>.
      </p>
    </div>

    <div>
      <h2 className={h2}>Gases a monitorar em saneamento e ETE</h2>
      <p className={`${p} mb-5`}>
        Referências da NR-15 (Anexo 11) e da NR-33. Os pontos de alarme do detector devem seguir o programa de
        gerenciamento de riscos da empresa.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full font-body text-sm border-collapse min-w-[560px]">
          <caption className="sr-only">Gases em saneamento e ETE, onde aparecem e limites de referência</caption>
          <thead>
            <tr><th className={th}>Gás</th><th className={th}>Onde aparece</th><th className={th}>Referência</th></tr>
          </thead>
          <tbody>
            {GASES.map((g) => (
              <tr key={g.gas}><td className={`${td} font-semibold text-primary-foreground`}>{g.gas}</td><td className={td}>{g.onde}</td><td className={td}>{g.limite}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <h2 className={h2}>Qual detector usar em cada situação</h2>
      <ul className="space-y-4">
        <li className={p}>
          <strong className={strong}>Entrada em poço de visita, elevatória ou tanque:</strong> multigás com bomba de
          sucção, para medir o fundo antes de alguém descer. Meça em várias alturas, começando por baixo. Exemplos:{' '}
          <Link to={`${MULTI}/${P.a119}`} className={a}>BT-A119</Link>,{' '}
          <Link to={`${MULTI}/${P.gp400}`} className={a}>BT-GP400</Link> e{' '}
          <Link to={`${MULTI}/${P.bt319}`} className={a}>BT-319</Link> (até 8 gases, para incluir cloro ou amônia).
        </li>
        <li className={p}>
          <strong className={strong}>Proteção pessoal durante o turno:</strong> multigás 4 em 1 por difusão (LEL, O2,
          CO e H2S) preso à roupa, como o <Link to={`${MULTI}/${P.g90}`} className={a}>BT-G90</Link>. Onde o único
          risco é o H2S, um monogás como o <Link to={`${MONO}/${P.bt810}`} className={a}>BT-810</Link> basta.
        </li>
        <li className={p}>
          <strong className={strong}>Trabalho longo dentro do espaço confinado:</strong> estação móvel com bomba e
          alarme, como a <Link to={`${FIXO}/${P.s400m}`} className={a}>BT-S400M</Link>, que acompanha a atmosfera
          enquanto a equipe trabalha.
        </li>
        <li className={p}>
          <strong className={strong}>Casa de bombas, gradeamento e casa de química:</strong> detector fixo com saída
          4-20 mA, RS485 ou relé para acionar alarme e exaustão, como o{' '}
          <Link to={`${FIXO}/${P.s400}`} className={a}>BT-S400</Link> e o{' '}
          <Link to={`${FIXO}/${P.s100}`} className={a}>BT-S100</Link>. Para H2S, instale perto do piso e dos pontos
          baixos.
        </li>
        <li className={p}>
          <strong className={strong}>Elevatórias remotas, sem energia ou rede:</strong> detector externo alimentado por
          energia solar e com envio de dados, como o <Link to={`${FIXO}/${P.bt204}`} className={a}>BT-204</Link>.
        </li>
      </ul>
    </div>

    <div>
      <h2 className={h2}>Rotina com o detector</h2>
      <ol className="space-y-3 list-decimal pl-5 marker:text-cyan marker:font-bold">
        <li className={p}><strong className={strong}>Auto-zero e bump test diários</strong>, antes das medições, como pede a NR-33 (item 33.5.15.5).</li>
        <li className={p}><strong className={strong}>Calibração em laboratório acreditado pelo Inmetro</strong> (item 33.5.15.6). Veja <Link to="/blog/calibracao-de-detector-de-gas-bump-test-e-nr-33" className={a}>como fazer bump test e calibração</Link>.</li>
        <li className={p}><strong className={strong}>Monitoramento contínuo</strong> enquanto houver gente no espaço confinado (item 33.5.15.3).</li>
        <li className={p}><strong className={strong}>Nunca entrar para socorrer sem medir</strong>: o resgate exige detector e proteção respiratória adequada.</li>
      </ol>
    </div>

    <div>
      <h2 className={h2}>Inspeção visual de redes e tubulações</h2>
      <p className={p}>
        Além da detecção de gás, as equipes de saneamento inspecionam redes de esgoto e drenagem sem abrir vala. Para
        isso, veja os boroscópios de tubulação da <Link to="/linha-t" className={a}>Linha T</Link>, com cabo de até
        120 m, e os robôs de inspeção da <Link to="/linha-r" className={a}>Linha R</Link>, para dutos maiores.
      </p>
    </div>
  </div>
);

export const SANEAMENTO: SectorContent = {
  path: '/detector-de-gas/saneamento-e-ete',
  seoTitle: 'Detector de Gás para Saneamento e ETE | BOROTEC',
  seoDescription:
    'Detector de gás para esgoto, elevatórias e ETE: H2S, metano, O2, CO e cloro. Limites da NR-15 e NR-33 e modelos portáteis e fixos indicados.',
  breadcrumbs: [
    { name: 'Detector de Gás', path: '/detector-de-gas' },
    { name: 'Saneamento e ETE', path: '/detector-de-gas/saneamento-e-ete' },
  ],
  badge: 'Aplicação: saneamento',
  h1Start: 'Detector de gás para ',
  h1End: 'saneamento e ETE',
  heroDescription:
    'H2S, metano e falta de oxigênio em redes de esgoto, elevatórias, poços de visita e estações de tratamento. Veja quais gases medir, os limites da NR-15 e da NR-33 e o detector indicado para cada situação.',
  body,
  productGroups: [
    {
      title: 'Portáteis para entrada e uso pessoal',
      text: 'Multigás com bomba para medir antes da entrada, multigás por difusão para o turno e monogás quando o risco é só o H2S.',
      ids: [P.a119, P.gp400, P.bt319, P.g90, P.bt810],
    },
    {
      title: 'Monitoramento contínuo e fixo',
      text: 'Estação móvel para o trabalho em espaço confinado e detectores fixos para casas de bombas, gradeamento, casa de química e elevatórias remotas.',
      ids: [P.s400m, P.s400, P.s100, P.bt204],
    },
  ],
  faqs: [
    {
      question: 'Quais gases medir em rede de esgoto e ETE?',
      answer:
        'No mínimo oxigênio (O2), gases inflamáveis como o metano (LEL), sulfeto de hidrogênio (H2S) e monóxido de carbono (CO), que é o conjunto dos detectores 4 em 1. Em casa de química, inclua cloro; em tratamento de lodo, avalie amônia.',
    },
    {
      question: 'Qual o limite de H2S em saneamento?',
      answer:
        'A NR-15 (Anexo 11) fixa 8 ppm como média para jornadas de até 48 horas semanais, e nenhuma medição isolada pode passar de 16 ppm. Acima disso a situação é de risco grave e iminente.',
    },
    {
      question: 'Precisa de detector com bomba para entrar em poço de visita?',
      answer:
        'É o recomendado. A bomba puxa o ar do fundo do poço por uma mangueira antes da entrada, sem expor o trabalhador. Como o H2S é mais pesado que o ar, meça em várias alturas, começando pelo fundo.',
    },
    {
      question: 'Quais os valores de entrada em espaço confinado pela NR-33?',
      answer:
        'O oxigênio deve ficar entre 19,5% e 23% (o ideal é 20,9%), os inflamáveis abaixo de 10% do LIE, conforme o modelo de Permissão de Entrada e Trabalho da NR-33, e os gases tóxicos abaixo dos limites de exposição.',
    },
    {
      question: 'Detector fixo de H2S em elevatória: onde instalar?',
      answer:
        'Perto do piso e dos pontos baixos onde o gás se acumula, e próximo das fontes, como poço úmido, gradeamento e bombas. O detector fixo pode acionar alarme e exaustão pela saída 4-20 mA, RS485 ou relé. O ponto exato depende do projeto e da ventilação do local.',
    },
  ],
  ctaTitle: 'Precisa equipar a equipe de saneamento?',
  ctaText:
    'Conte quais locais a equipe acessa (redes, elevatórias, ETE ou ETA) e quantas pessoas entram ao mesmo tempo. Ajudamos a escolher entre portátil, estação móvel e fixo e a configuração de gases.',
};
