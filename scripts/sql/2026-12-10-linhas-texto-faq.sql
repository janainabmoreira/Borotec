-- Texto e perguntas frequentes das páginas de linha (10/12/2026)
-- Rode no Supabase: SQL Editor > New query > cole tudo > Run.
-- Pode rodar de novo sem problema: a coluna só é criada se não existir e os
-- textos são sobrescritos com esta versão.

alter table public.product_lines add column if not exists intro text;
alter table public.product_lines add column if not exists faqs jsonb not null default '[]'::jsonb;

update public.product_lines set
  intro = $t$A Linha T reúne boroscópios para inspeção interna de tubulações, dutos e redes, sem desmontar e sem quebrar paredes. A sonda entra pela própria abertura da linha e mostra ao vivo trincas, corrosão, incrustações, raízes, obstruções e defeitos de solda, com gravação em vídeo para o relatório.

### Qual modelo escolher

| Situação | Modelo indicado |
|---|---|
| Tubulações longas, até 120 m de percurso | BT-1000, cabo de aço inox de 10 a 120 m, câmera Full HD |
| Diâmetros maiores, quando é preciso olhar a parede em volta | BT-1001, dupla câmera com visão 360°, cabo de 21 a 30 m |

### O que avaliar antes de comprar

**Comprimento do cabo:** meça o maior trecho entre duas aberturas e escolha um cabo com folga. Cabo curto demais obriga a abrir mais pontos de acesso.

**Diâmetro da tubulação:** a sonda precisa passar com folga pelas curvas. Em linhas finas, a sonda mais estreita faz diferença; em linhas largas, a visão 360° evita girar a sonda a cada metro.

**Ambiente:** os dois modelos têm proteção IP68, para trabalhar com água, lama e umidade.

Para entender as técnicas de inspeção, leia o guia [como inspecionar tubulações industriais sem desmontagem](/blog/como-inspecionar-tubulacoes-industriais-sem-desmontagem-tecnicas-equipamentos-e-/).$t$,
  faqs = $t$[{"question": "Qual o comprimento máximo de cabo da Linha T?", "answer": "O BT-1000 está disponível com cabo de 10 a 120 metros. O BT-1001 trabalha com cabo de 21 a 30 metros e prioriza a visão 360° com dupla câmera."}, {"question": "O boroscópio pode entrar em tubulação com água?", "answer": "Sim. Os modelos da Linha T têm proteção IP68, próprios para tubulações com água, lama e umidade."}, {"question": "Dá para gravar a inspeção para o relatório?", "answer": "Sim. As imagens podem ser gravadas durante a inspeção e usadas em laudos e relatórios de manutenção."}, {"question": "Qual a diferença entre o BT-1000 e o BT-1001?", "answer": "O BT-1000 é voltado para percursos longos, com cabo de até 120 m e câmera Full HD. O BT-1001 tem dupla câmera com visão 360° e monitor de 7 polegadas, indicado para examinar a parede da tubulação em trechos de até 30 m."}]$t$::jsonb
where id = 'linha-t';

update public.product_lines set
  intro = $t$A Linha P reúne câmeras para inspeção de poço artesiano, poço tubular profundo e reservatórios. A câmera desce pelo poço e mostra ao vivo o revestimento, os filtros, as juntas, incrustações e obstruções, com a profundidade exata de cada ponto no contador de metragem. O resultado é um diagnóstico com imagem, em vez de suposição, antes de limpar, recuperar ou condenar um poço.

### Qual modelo escolher pela profundidade

| Profundidade do poço | Modelo indicado |
|---|---|
| Reservatórios e poços até 100 m | BT-8100, câmera subaquática de 55 mm (opcional 29 mm) e monitor IPS de 10" |
| Poços até 200 m | BT-8000, sonda 360° em aço inox e imagem HD |
| Poços até 200 m sem esforço manual | BT-8400, guincho elétrico e visão dupla com giro de 360° |
| Poços de 100 a 300 m | BT-8300, visão dupla (frontal e lateral 360°) e monitor de 8" ou 13" |
| Poços de 200 a 500 m | BT-8500, guincho motorizado, bússola, temperatura e Wi-Fi |

### Visão frontal ou visão dupla

A câmera frontal mostra o que está à frente, como o nível da água, obstruções e o fundo. A visão dupla acrescenta uma câmera lateral que gira 360° e enxerga a parede do poço de frente, o que é essencial para avaliar filtros, juntas e furos no revestimento.

### O que mais considerar

**Vedação:** a pressão da água aumenta com a profundidade. Escolha um modelo com vedação maior que a profundidade do poço.

**Guincho:** acima de 200 m, o peso do cabo torna a descida manual cansativa. O guincho elétrico ou motorizado sobe e desce o cabo com controle.

**Laudo:** a gravação em vídeo com anotações ajuda a montar o relatório técnico para o cliente.$t$,
  faqs = $t$[{"question": "Até que profundidade as câmeras da Linha P chegam?", "answer": "Depende do modelo: o BT-8100 tem vedação até 100 m, o BT-8000 e o BT-8400 trabalham até 200 m de cabo, o BT-8300 até 300 m e o BT-8500 até 500 m."}, {"question": "O que a câmera de poço consegue mostrar?", "answer": "Revestimento, filtros, juntas, incrustações, furos, obstruções e o nível da água, sempre com a profundidade exata indicada pelo contador de metragem."}, {"question": "Preciso de visão dupla?", "answer": "Se o objetivo é avaliar a parede do poço, como filtros e juntas, sim. A câmera lateral com giro de 360° enxerga a parede de frente. Para localizar obstruções e verificar o fundo, a câmera frontal costuma bastar."}, {"question": "A inspeção pode ser gravada para o laudo?", "answer": "Sim. Os modelos gravam a inspeção em vídeo, com anotações, para compor o laudo técnico do poço."}]$t$::jsonb
where id = 'linha-p';

update public.product_lines set
  intro = $t$A Linha TC é para inspeção em altura sem andaime, escada ou trabalho em altura. A câmera fica na ponta de uma haste telescópica e mostra ao vivo telhados, calhas, vigas, forros, tubulações aéreas, luminárias e estruturas elevadas, com o operador em segurança no chão.

### BT-3000: telescópico com rotação 360°

O BT-3000 alcança até 5 metros de altura com a haste estendida. A câmera gira 360° para olhar em todas as direções sem reposicionar a haste e grava em até 4K, com imagem ao vivo na tela. A proteção IP65 permite usar em áreas externas.

### Onde ela substitui o andaime

**Manutenção predial:** telhados, calhas, rufos e forros, para localizar infiltrações e peças soltas.

**Indústria:** tubulações aéreas, bandejas de cabos, pontes rolantes e estruturas metálicas.

**Seguros e vistorias:** registro em vídeo de áreas altas para laudos, sem montar estrutura.

Usar a câmera no lugar do acesso físico reduz tempo de preparação e o risco de queda, e a gravação documenta o que foi visto.$t$,
  faqs = $t$[{"question": "Até que altura a câmera telescópica chega?", "answer": "O BT-3000 alcança até 5 metros com a haste estendida, somando a altura do operador ao alcance da haste."}, {"question": "A câmera grava as imagens?", "answer": "Sim. O BT-3000 grava em até 4K e mostra a imagem ao vivo durante a inspeção."}, {"question": "Pode ser usada ao ar livre?", "answer": "Sim. O BT-3000 tem proteção IP65 contra poeira e jatos de água."}, {"question": "A câmera telescópica substitui o trabalho em altura?", "answer": "Para inspeção visual, na maior parte dos casos sim: o operador vê e grava a área de cima a partir do chão. Para reparos, o acesso físico continua necessário, mas a câmera ajuda a planejar a intervenção."}]$t$::jsonb
where id = 'linha-tc';

update public.product_lines set
  intro = $t$A Linha R reúne robôs de inspeção para tubulações e dutos onde a sonda empurrada não chega: trechos longos, diâmetros grandes e redes com várias curvas. O robô se desloca dentro da tubulação controlado pelo operador e transmite imagem ao vivo, com gravação para o relatório.

### BT700B: robô com câmera panorâmica HD

O BT700B inspeciona tubulações de 75 a 560 mm de diâmetro, com até 100 m de cabo. A câmera panorâmica HD captura imagens em 360° de até 12 MP e permite medir defeitos, como trincas, deformações, desalinhamento de juntas, depósitos e infiltrações. A proteção é IP65.

### Quando usar um robô

**Redes de esgoto e drenagem:** diagnóstico antes de obras de recuperação e conferência depois do serviço.

**Dutos industriais:** inspeção de linhas de processo e galerias sem expor equipes a espaço confinado.

**Recebimento de obra:** registro em vídeo do estado da tubulação nova, para aceite técnico.$t$,
  faqs = $t$[{"question": "Qual diâmetro de tubulação o robô inspeciona?", "answer": "O BT700B trabalha em tubulações de 75 a 560 mm de diâmetro."}, {"question": "Qual o alcance do robô?", "answer": "O BT700B opera com até 100 m de cabo."}, {"question": "Robô ou boroscópio: qual escolher?", "answer": "O boroscópio de sonda empurrada é mais simples e atende diâmetros menores. O robô é indicado para diâmetros maiores, trechos longos e quando é preciso medir defeitos com imagem panorâmica."}, {"question": "O robô ajuda a evitar a entrada em espaço confinado?", "answer": "Sim. A inspeção é feita com o operador do lado de fora, o que reduz a exposição da equipe aos riscos do espaço confinado."}]$t$::jsonb
where id = 'linha-r';

update public.product_lines set
  intro = $t$A Linha E reúne videoscópios para inspeções críticas, em que não basta ver o defeito: é preciso medir. O videoscópio entra por aberturas pequenas e mede trincas, desgaste, corrosão e deformações sem contato e sem desmontar o equipamento.

### BT-3D: medição 3D com precisão de 0,1 mm

O BT-3D usa câmera estéreo para gerar um modelo 3D do ponto inspecionado com um clique. São 6 métodos de medição, como comprimento, profundidade, área e distância ponto a plano, com precisão de 0,1 mm. A imagem é HD 720p, a sonda é flexível, com 3 m, e a proteção é IP65.

### Onde a medição faz diferença

**Turbinas e motores:** dimensionar desgaste e danos em pás e câmaras para decidir entre manter em operação ou parar.

**Soldas e fundidos:** medir profundidade de trincas e porosidade em pontos de difícil acesso.

**Controle de qualidade:** conferir rebarbas e dimensões internas de peças usinadas.

Com a medida em mãos, o laudo deixa de ser "há um desgaste" e passa a dizer quanto, o que permite comparar com os limites do fabricante.$t$,
  faqs = $t$[{"question": "Qual a precisão de medição do BT-3D?", "answer": "O BT-3D mede com precisão de 0,1 mm, usando modelagem 3D por câmera estéreo."}, {"question": "Que tipos de medida o videoscópio 3D faz?", "answer": "São 6 métodos de medição, incluindo comprimento, profundidade, área e distância ponto a plano."}, {"question": "Qual o comprimento da sonda?", "answer": "O BT-3D tem sonda flexível de 3 m, com imagem HD 720p e proteção IP65."}, {"question": "Para que serve medir no videoscópio?", "answer": "Para dimensionar o defeito e compará-lo com os limites do fabricante, decidindo com base em números se o equipamento continua em operação ou precisa de reparo."}]$t$::jsonb
where id = 'linha-e';

update public.product_lines set
  intro = $t$A Linha H reúne equipamentos de visualização para a área da saúde: procedimentos clínicos, intubação de vias aéreas e inspeção e manutenção de equipamentos hospitalares, como autoclaves, endoscópios e tubulações de gases medicinais.

### BT-Hospitalar: videoendoscópio clínico flexível

O BT-Hospitalar tem sonda flexível de 5,8 mm de diâmetro e 600 mm de comprimento, articulação de 180° (±10°) e tela IPS rotativa de 3,5". A proteção é IP67. É indicado para intubação de vias aéreas, procedimentos clínicos e inspeção de equipamentos hospitalares.

### Para a engenharia clínica

Na manutenção de equipamentos médicos, o videoendoscópio permite verificar o interior de câmaras, tubulações e canais sem desmontar, registrar o estado do equipamento e documentar a manutenção.$t$,
  faqs = $t$[{"question": "Qual o diâmetro e o comprimento da sonda do BT-Hospitalar?", "answer": "A sonda tem 5,8 mm de diâmetro e 600 mm de comprimento, com articulação de 180° (±10°)."}, {"question": "O BT-Hospitalar serve para intubação?", "answer": "Sim. Ele é indicado como videolaringoscópio flexível para intubação de vias aéreas e outros procedimentos clínicos."}, {"question": "Pode ser usado na manutenção de equipamentos hospitalares?", "answer": "Sim. A engenharia clínica usa o videoendoscópio para inspecionar o interior de autoclaves, canais e tubulações sem desmontar o equipamento."}, {"question": "Qual a proteção do equipamento?", "answer": "O BT-Hospitalar tem proteção IP67."}]$t$::jsonb
where id = 'linha-h';

update public.product_lines set
  intro = $t$A Linha D é a linha de câmeras termográficas para a rotina de inspeção elétrica: painéis, quadros de distribuição, disjuntores, barramentos, conexões e motores. A câmera mostra pontos quentes, sobrecargas e desequilíbrios de fase antes que virem desligamento, incêndio ou parada não planejada.

### Qual modelo escolher

| Necessidade | Modelo indicado |
|---|---|
| Primeira câmera, uso frequente e leve | BT-D10, 160x120, 330 g, de -20 °C a 550 °C |
| Rotina de manutenção industrial | BT-200D, 256x192, proteção IP54 |
| Mais detalhe e conectividade | BT-200E, 384x288, câmera visível de 5 MP, tela touch e Wi-Fi |

Todos têm sensibilidade térmica (NETD) menor que 50 mK e precisão de ±2 °C.

### Resolução: por que importa

Mais pixels térmicos significam mais pontos medidos na mesma imagem. Em painéis com muitos componentes pequenos, ou quando a inspeção é feita a alguns metros de distância, uma resolução maior separa melhor um terminal quente do componente vizinho.

### Como usar na manutenção

A inspeção termográfica deve ser feita com o circuito carregado, de preferência acima de 40% da carga nominal. Compare fases iguais entre si: uma diferença de temperatura entre elas é o principal sinal de mau contato ou desequilíbrio. Saiba mais no guia de [manutenção preditiva](/blog/manutencao-preditiva/).$t$,
  faqs = $t$[{"question": "Qual câmera termográfica escolher para inspeção elétrica?", "answer": "Para começar e para uso frequente, o BT-D10 é leve e mede até 550 °C. Para a rotina industrial, o BT-200D tem 256x192 e proteção IP54. Para mais detalhe, o BT-200E tem 384x288, câmera visível de 5 MP e Wi-Fi."}, {"question": "Qual a precisão das câmeras da Linha D?", "answer": "Os modelos têm precisão de ±2 °C e sensibilidade térmica menor que 50 mK."}, {"question": "Em que momento fazer a termografia no painel?", "answer": "Com o circuito carregado, de preferência acima de 40% da carga nominal. Sem carga, o mau contato não aquece e o defeito não aparece."}, {"question": "Dá para gerar relatório com as imagens?", "answer": "Sim. As imagens térmicas são salvas com as temperaturas medidas e podem ser transferidas para montar o relatório de inspeção."}]$t$::jsonb
where id = 'linha-d-camera-termografica-inspecao-eletrica';

update public.product_lines set
  intro = $t$A Linha X reúne câmeras termográficas de alta resolução para inspeções industriais que exigem detalhe a distância: subestações, linhas aéreas, fornos, refratários, tubulações de vapor e equipamentos rotativos.

### Qual modelo escolher

| Necessidade | Modelo indicado |
|---|---|
| Inspeção industrial com foco manual | BT-X300, 384x288, IFOV 1,3 mrad |
| Longa distância e máximo detalhe | BT-X600, 640x512, IFOV 0,66 mrad |

Os dois têm NETD menor que 40 mK e medem de -20 °C a 410 °C.

### IFOV: o número que define o alcance

O IFOV (resolução espacial) indica o tamanho do menor ponto que cada pixel enxerga. Quanto menor o valor em mrad, menor o objeto que a câmera mede com precisão a uma mesma distância. Com 0,66 mrad, o BT-X600 enxerga cerca de metade do tamanho de ponto do BT-X300, o que permite medir conexões pequenas em subestações a partir do chão.

### Foco manual

O foco manual permite ajustar a nitidez com precisão em alvos distantes, onde o foco fixo deixaria a imagem borrada e a temperatura medida mais baixa do que a real.$t$,
  faqs = $t$[{"question": "Qual a diferença entre o BT-X300 e o BT-X600?", "answer": "O BT-X300 tem resolução de 384x288 e IFOV de 1,3 mrad. O BT-X600 tem 640x512 e IFOV de 0,66 mrad, o que dá mais detalhe para inspeções a longa distância."}, {"question": "O que é IFOV?", "answer": "É a resolução espacial da câmera: o tamanho do menor ponto que cada pixel enxerga. Quanto menor o valor, menor o objeto medido com precisão a distância."}, {"question": "Qual a faixa de temperatura da Linha X?", "answer": "Os dois modelos medem de -20 °C a 410 °C, com sensibilidade térmica menor que 40 mK."}, {"question": "Por que o foco manual é importante?", "answer": "Em alvos distantes, um foco mal ajustado borra a imagem e faz a câmera medir uma temperatura menor que a real. O foco manual permite ajustar a nitidez com precisão."}]$t$::jsonb
where id = 'linha-x-inspecao-industrial';

update public.product_lines set
  intro = $t$A Linha SC-A reúne câmeras termográficas com lentes intercambiáveis de 6° a 48°. Com o mesmo equipamento, você inspeciona um painel a um metro de distância com a lente grande-angular e uma subestação a dezenas de metros com a teleobjetiva.

### Qual modelo escolher

| Resolução | Modelo | IFOV com lente de 24° |
|---|---|---|
| 384x288 | BT-SC300A | 1,30 mrad |
| 480x360 | BT-SC500-A | 0,92 mrad |
| 640x512 | BT-SC600A | 0,66 mrad |

Todos têm foco manual, NETD menor que 40 mK e medição de -20 °C a 410 °C, com faixa até 2.000 °C opcional.

### Para que servem as lentes intercambiáveis

**Lente de 48° (grande-angular):** enxerga um painel inteiro de perto, em salas estreitas.

**Lente de 24° (padrão):** uso geral na manutenção.

**Lente de 6° (teleobjetiva):** aproxima alvos distantes, como conexões em torres e subestações, mantendo a medição precisa.

### SC-A ou SC-B?

A SC-A tem foco manual e atende bem quem já domina a técnica. A [Linha SC-B](/termografia/linha-sc-b/inspecao-de-precisao) acrescenta foco automático, medição de distância a laser e anotação por voz, para quem produz laudos todos os dias.$t$,
  faqs = $t$[{"question": "Quais lentes as câmeras da Linha SC-A aceitam?", "answer": "Lentes intercambiáveis de 6° a 48°, da grande-angular para inspeções de perto à teleobjetiva para alvos distantes."}, {"question": "A Linha SC-A mede altas temperaturas?", "answer": "A faixa padrão vai de -20 °C a 410 °C, com opção de medição até 2.000 °C."}, {"question": "Qual a diferença entre os três modelos?", "answer": "A resolução: o BT-SC300A tem 384x288, o BT-SC500-A tem 480x360 e o BT-SC600A tem 640x512. Quanto maior a resolução, mais detalhe e mais alcance para medir objetos pequenos."}, {"question": "Qual a diferença entre a Linha SC-A e a SC-B?", "answer": "A SC-A tem foco manual. A SC-B tem foco automático, medição de distância a laser até 40 m, reconhecimento automático de lente e anotação por voz."}]$t$::jsonb
where id = 'inspecao-avancada';

update public.product_lines set
  intro = $t$A Linha SC-B é a linha de câmeras termográficas para quem produz laudos todos os dias. Ela combina foco automático, medição de distância a laser até 40 m e lentes intercambiáveis de 6° a 48°, com reconhecimento automático da lente e anotação por voz.

### Qual modelo escolher

| Resolução | Modelo |
|---|---|
| 384x288 | BT-300B |
| 480x360 | BT-500B, IFOV de 0,92 mrad com lente de 24° |
| 640x512 | BT-600B, IFOV de 0,66 mrad com lente de 24° |

### O que o foco automático e o laser resolvem

**Foco automático:** a imagem sai nítida mesmo em inspeções rápidas e repetitivas, e a temperatura medida não é reduzida por desfoque.

**Distância a laser:** a câmera mede a distância até o alvo, o que ajuda a corrigir a medição e a registrar as condições da inspeção no laudo.

**Anotação por voz:** o termografista grava observações sobre cada imagem sem parar para digitar.

### SC-B ou SC-A?

Se a rotina é de muitas imagens e laudos, a SC-B economiza tempo em cada ponto. Se o orçamento é a prioridade e a equipe domina o foco manual, a [Linha SC-A](/termografia/linha-sc-a/inspecao-avancada) oferece as mesmas lentes intercambiáveis.$t$,
  faqs = $t$[{"question": "A Linha SC-B tem foco automático?", "answer": "Sim. Os três modelos têm foco automático e medição de distância a laser até 40 m."}, {"question": "Quais lentes a Linha SC-B aceita?", "answer": "Lentes intercambiáveis de 6° a 48°, com reconhecimento automático da lente instalada."}, {"question": "Qual a diferença entre o BT-300B, o BT-500B e o BT-600B?", "answer": "A resolução térmica: 384x288, 480x360 e 640x512, respectivamente."}, {"question": "Para quem a Linha SC-B é indicada?", "answer": "Para termografistas e empresas de manutenção que fazem muitas inspeções e laudos, e ganham tempo com foco automático, laser e anotação por voz."}]$t$::jsonb
where id = 'inspecao-de-precisao';

update public.product_lines set
  intro = $t$O detector multigás portátil mede vários gases ao mesmo tempo e é o equipamento padrão para entrada em espaço confinado: oxigênio (O2), gases inflamáveis (LEL), monóxido de carbono (CO) e sulfeto de hidrogênio (H2S), além de outros gases tóxicos conforme a configuração.

### BT-319: até 8 gases com bomba de sucção

O BT-319 mede de 1 a 8 gases simultaneamente, com sensores substituíveis e alarme em 3 níveis. A bomba de sucção puxa a amostra de ar de dentro do espaço confinado antes da entrada, com o trabalhador do lado de fora. A proteção é IP65 e a bateria dura mais de 8 horas.

### Por que a bomba de sucção importa

A NR-33 exige avaliar a atmosfera antes da entrada. Com bomba, a medição é feita em vários níveis do tanque, poço ou galeria por uma mangueira, sem expor ninguém. Gases mais pesados que o ar, como o H2S, se acumulam no fundo; gases mais leves, como o metano, ficam no alto. Por isso a medição deve ser feita em diferentes alturas.

Para saber quais gases medir em cada situação, leia o guia [NR-33: quais gases medir em espaço confinado](/blog/nr-33-espaco-confinado-detector-de-gas/).$t$,
  faqs = $t$[{"question": "Quantos gases o BT-319 mede ao mesmo tempo?", "answer": "De 1 a 8 gases simultaneamente, conforme a configuração de sensores."}, {"question": "Para que serve a bomba de sucção?", "answer": "Para coletar a amostra de ar de dentro do espaço confinado antes da entrada, por uma mangueira, com o trabalhador do lado de fora, como pede a avaliação de atmosfera da NR-33."}, {"question": "Quais gases um detector multigás normalmente mede?", "answer": "A configuração mais comum é de 4 gases: O2, LEL (inflamáveis), CO e H2S. Outros gases tóxicos podem ser incluídos conforme o risco do local."}, {"question": "Quanto tempo dura a bateria?", "answer": "O BT-319 opera por mais de 8 horas, o suficiente para um turno de trabalho."}]$t$::jsonb
where id = 'detector-multigas';

update public.product_lines set
  intro = $t$O detector monogás portátil monitora um único gás e é a opção mais compacta e econômica quando o risco é conhecido. O trabalhador leva o detector preso à roupa durante o turno e é alertado assim que a concentração passa do limite.

### BT-810: um gás, configurável

O BT-810 pode ser configurado para H2S, CO, O2, gases inflamáveis (LEL) e mais de 20 outros gases. A leitura é contínua por difusão, os alarmes são sonoros, visuais e vibratórios, a proteção é IP65 e a autonomia chega a 300 horas.

### Monogás ou multigás?

| Situação | Indicado |
|---|---|
| Risco de um único gás conhecido, uso pessoal durante o turno | Monogás (BT-810) |
| Entrada em espaço confinado, vários riscos ao mesmo tempo | [Multigás](/detector-de-gas/linha-multigas/detector-multigas-portatil) (BT-319) |

### Onde é mais usado

**Estações de tratamento de esgoto:** H2S.

**Estacionamentos e áreas de caldeiras:** CO.

**Câmaras frias e áreas com gases inertes:** O2, para detectar falta de oxigênio.

**Plantas químicas:** o gás específico do processo.$t$,
  faqs = $t$[{"question": "Quais gases o BT-810 detecta?", "answer": "Ele é configurado para um gás: H2S, CO, O2, inflamáveis (LEL) ou mais de 20 outros gases."}, {"question": "Quanto tempo dura a bateria do detector monogás?", "answer": "O BT-810 tem autonomia de até 300 horas."}, {"question": "Monogás serve para entrar em espaço confinado?", "answer": "Para avaliar a atmosfera antes da entrada, o recomendado é o multigás com bomba de sucção, que mede O2, inflamáveis e tóxicos ao mesmo tempo. O monogás é indicado para monitorar um risco conhecido durante o trabalho."}, {"question": "Como o detector avisa o trabalhador?", "answer": "Com alarmes sonoros, visuais e vibratórios quando a concentração passa do limite configurado."}]$t$::jsonb
where id = 'detector-monogas-portatil';

update public.product_lines set
  intro = $t$O detector de gás fixo fica instalado em pontos estratégicos da planta e monitora o ambiente 24 horas por dia. Ligado a uma central ou ao sistema de automação, aciona alarmes, exaustores e válvulas quando a concentração passa do limite.

### BT-S100: inflamáveis e tóxicos

O BT-S100 detecta mais de 20 gases, entre inflamáveis e tóxicos. Tem saída 4-20 mA ou RS485 para integração com CLP e centrais, relé de alarme, alimentação 24 Vcc, proteção IP66 e certificação Ex ia IIC T6 para áreas classificadas.

### Onde instalar

**Áreas de armazenamento e linhas de gás:** GLP, gás natural e solventes.

**Casas de máquinas e frigoríficos:** amônia e outros refrigerantes.

**Salas de baterias:** hidrogênio.

A altura de instalação depende do gás: gases mais pesados que o ar, como o GLP, pedem sensores perto do piso; gases mais leves, como o gás natural e o hidrogênio, pedem sensores perto do teto.

### Fixo e portátil se completam

O fixo protege a área continuamente. O portátil protege o trabalhador onde ele estiver, inclusive em espaços confinados. Para áreas Ex, confira o guia de [certificações ATEX e IECEx](/blog/certificacoes-atex-iecex/).$t$,
  faqs = $t$[{"question": "O detector fixo pode ser ligado ao CLP?", "answer": "Sim. O BT-S100 tem saída 4-20 mA ou RS485 e relé de alarme para integração com CLP, centrais e sistemas de exaustão."}, {"question": "O BT-S100 pode ser instalado em área classificada?", "answer": "Sim. Ele tem certificação Ex ia IIC T6 e proteção IP66."}, {"question": "Em que altura instalar o detector de gás fixo?", "answer": "Depende da densidade do gás: perto do piso para gases mais pesados que o ar, como o GLP, e perto do teto para gases mais leves, como o gás natural e o hidrogênio."}, {"question": "Quais gases o BT-S100 detecta?", "answer": "Mais de 20 gases, entre inflamáveis e tóxicos, conforme o sensor instalado."}]$t$::jsonb
where id = 'detector-de-gas-fixo';

update public.product_lines set
  intro = $t$A câmera acústica transforma sons, inclusive o ultrassom que o ouvido não percebe, em uma imagem colorida sobreposta à cena. Ela mostra o ponto exato de vazamentos de ar comprimido e gás, descargas parciais e ruídos anormais, a distância e com a produção funcionando.

### BT 2000: acústica e termografia à prova de explosão

A BT 2000 combina imagem acústica, câmera térmica de 640x512 e câmera visível de 13 MP no mesmo equipamento, com versões de 65 ou 132 microfones e proteção IP54. É à prova de explosão, para uso em plantas petroquímicas e áreas classificadas.

### O que ela encontra

**Vazamentos de ar comprimido:** um dos maiores desperdícios de energia na indústria. A câmera localiza vazamentos pequenos em ambientes barulhentos, onde o ouvido não ajuda.

**Vazamentos de gás:** em linhas de processo, válvulas e flanges.

**Descargas parciais:** em subestações, isoladores e painéis de média e alta tensão, antes que evoluam para falha.

### Por que acústica e térmica juntas

A acústica localiza a falha pelo som; a termografia confirma se há aquecimento no mesmo ponto. Em descargas parciais, por exemplo, as duas leituras juntas dão mais segurança ao diagnóstico. Saiba mais sobre [manutenção preditiva](/blog/manutencao-preditiva/).$t$,
  faqs = $t$[{"question": "O que a câmera acústica detecta?", "answer": "Vazamentos de ar comprimido e gás, descargas parciais em sistemas elétricos e ruídos anormais em equipamentos, inclusive em frequências de ultrassom."}, {"question": "A câmera acústica funciona em ambiente barulhento?", "answer": "Sim. O conjunto de microfones localiza a direção do som e mostra a origem na imagem, mesmo com ruído de fundo da fábrica."}, {"question": "A BT 2000 pode ser usada em área classificada?", "answer": "Sim. A BT 2000 é à prova de explosão, indicada para plantas petroquímicas e áreas com atmosfera explosiva."}, {"question": "Qual a vantagem de ter termografia na câmera acústica?", "answer": "A acústica localiza a falha pelo som e a termografia confirma se há aquecimento no mesmo ponto, o que torna o diagnóstico mais seguro."}]$t$::jsonb
where id = 'inspecao-acustica';

-- Conferência: deve listar 14 linhas com texto e 4 perguntas cada.
select id, length(intro) as caracteres_texto, jsonb_array_length(faqs) as perguntas
from public.product_lines where intro is not null order by sort_order;
