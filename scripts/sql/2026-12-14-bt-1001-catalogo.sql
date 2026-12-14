-- BT-1001 (Linha T): ficha preenchida com o catálogo "CATALOGO_BT-1001.pdf" enviado em 14/12/2026.
-- Corrige dados sem base no catálogo que estavam no banco ("21 a 30 metros",
-- "tubulações de 25 a 200 mm", "curvas de 90°"). Comprimentos: 20 e 30 m.
-- Regra da Linha T: IP68 vale para a cabeça de câmera; diâmetro mínimo de tubulação não é deduzido.

update products set
  description = 'Boroscópio para tubulações com cabeça rotativa de 23 mm em aço inox, câmera dupla com visão 360° e vídeo 1080p. Cabo de fibra de vidro de 20 ou 30 m e monitor colorido de 7″.',
  seo_description = 'Boroscópio BT-1001: cabeça rotativa de 23 mm com câmera dupla 360°, IP68, vídeo 1080p, monitor 7" e cabo de 20 ou 30 m. Para tubos, esgoto e CIP. Peça orçamento.',
  probe = 'Ø23mm', cable = '30m', camera = '1080p', ip = 'IP68', updated_at = now()
where id = 'boroscopio-de-inspecao-360-para-tubulacoes-ate-30-metros-bt-1001';

update product_details set
  features = $j$[
    {"label":"Câmera dupla 360°","sublabel":"Cabeça rotativa","icon_name":"Camera"},
    {"label":"Cabo de 20 ou 30 m","sublabel":"Fibra de vidro, Ø 6 mm","icon_name":"Waypoints"},
    {"label":"Monitor 7\"","sublabel":"Colorido","icon_name":"Monitor"},
    {"label":"IP68","sublabel":"Na cabeça de câmera","icon_name":"Droplets"}
  ]$j$::jsonb,
  specs_left = $j$[
    {"title":"Cabo e Sonda","icon_name":"Plug2","rows":[
      {"label":"Comprimentos","value":"20 ou 30 metros","highlight":"accent"},
      {"label":"Diâmetro do cabo","value":"6 mm"},
      {"label":"Material do cabo","value":"Tubo de fibra de vidro"},
      {"label":"Tipo de Sonda","value":"Rígida (cabo de empurrar)"}]},
    {"title":"Cabeça de Câmera","icon_name":"Eye","rows":[
      {"label":"Diâmetro","value":"23 mm","highlight":"accent"},
      {"label":"Câmera","value":"Dupla, cabeça rotativa"},
      {"label":"Ângulo de visão","value":"360°"},
      {"label":"Material","value":"Aço inoxidável"},
      {"label":"Fonte luminosa","value":"LEDs com ajuste de intensidade"},
      {"label":"Classificação IP","value":"IP68, à prova d'água","highlight":"accent"}]}
  ]$j$::jsonb,
  specs_right = $j$[
    {"title":"Imagem e Armazenamento","icon_name":"Video","rows":[
      {"label":"Tamanho da tela","value":"7 polegadas, colorida"},
      {"label":"Resolução de vídeo","value":"1080p","highlight":"accent"},
      {"label":"Formato de imagem","value":"JPG"},
      {"label":"Formato de vídeo","value":"AVI"},
      {"label":"Armazenamento","value":"Cartão SD de 8 GB"},
      {"label":"Tempo limite de gravação","value":"10 minutos"},
      {"label":"Peso bruto","value":"2 kg"}]},
    {"title":"Conteúdo da Embalagem","icon_name":"Package","rows":[
      {"label":"Maleta","value":"Alumínio, para transporte"},
      {"label":"Carregador","value":"Bateria de carregamento"},
      {"label":"Centralizador","value":"Incluso"},
      {"label":"Conjunto boroscópio","value":"Monitor, carretel com cabo e cabeça de câmera"}]}
  ]$j$::jsonb,
  applications = array[
    'Inspeção visual de tubulações de processo CIP (clean in place)',
    'Inspeção de cordões de solda, desgaste, fissuras, trincas e corrosão',
    'Inspeção de tubos e canos',
    'Redes de esgoto',
    'Dutos industriais',
    'Registro em foto e vídeo para laudos de manutenção'
  ]::text[],
  accessories_list = array['Maleta em alumínio para transporte','Carregador da bateria','Centralizador','Conjunto boroscópio (monitor, carretel e cabeça de câmera)']::text[],
  faqs = $j$[
    {"question":"Quais comprimentos de cabo o BT-1001 tem?","answer":"O BT-1001 é fornecido com cabo de fibra de vidro de 20 ou 30 metros, com 6 mm de diâmetro."},
    {"question":"Como funciona a câmera dupla 360°?","answer":"A cabeça de 23 mm é rotativa e tem câmera dupla, o que permite ver a parede interna da tubulação em volta, e não só para a frente. Assim dá para examinar soldas, trincas e corrosão sem girar o cabo a cada metro."},
    {"question":"O BT-1001 pode entrar em tubulação com água?","answer":"Sim. A cabeça de câmera, em aço inoxidável, tem proteção IP68. O monitor deve ficar fora da água."},
    {"question":"Para que serve o centralizador?","answer":"O centralizador, que acompanha o equipamento, mantém a cabeça de câmera no centro do tubo. Isso deixa a imagem da parede mais uniforme durante a inspeção."},
    {"question":"Qual a diferença entre o BT-1001 e o BT-1000?","answer":"O BT-1001 tem câmera dupla com visão 360°, cabeça de 23 mm, cabo de 20 ou 30 m e monitor de 7\". O BT-1000 é indicado para percursos longos, com cabo de até 120 m, cabeça de 17 ou 23 mm e monitor de 4,3\"."}
  ]$j$::jsonb,
  specs_description = $t$O BT-1001 é um boroscópio para inspeção interna de tubos, canos, esgotos e dutos. A cabeça de 23 mm, em aço inoxidável e com proteção IP68, é rotativa e tem câmera dupla: em vez de olhar só para a frente, ela mostra a parede interna em volta, o que ajuda a examinar cordões de solda, desgaste, fissuras, trincas e corrosão em uma passagem.

O cabo de fibra de vidro, com 6 mm de diâmetro, é rígido para ser empurrado pela linha e vem com 20 ou 30 m. A imagem aparece num monitor colorido de 7 polegadas, e o equipamento grava foto (JPG) e vídeo 1080p (AVI) em cartão SD de 8 GB, para laudos e relatórios. Acompanham maleta de alumínio, carregador e centralizador, que mantém a câmera no centro do tubo.

É indicado para tubulações de processo CIP (clean in place) e outras linhas industriais. Para saber se a cabeça passa na sua tubulação, informe o diâmetro interno, a menor abertura de acesso e as curvas à equipe técnica. Para percursos mais longos, compare com o [BT-1000](/linha-t/boroscopio-para-inspecao-em-tubulacao-10-a-120-metros-borotec-bt-1000), com cabo de até 120 m.$t$
where product_id = 'boroscopio-de-inspecao-360-para-tubulacoes-ate-30-metros-bt-1001';

insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'Ficha do BT-1001 completada (Linha T)', 'Especificações, embalagem e FAQ do catálogo; comprimentos 20 e 30 m; removidos dados sem base');
