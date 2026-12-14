-- BT-400 (Linha M): reativado com os dados do catálogo "BT-400.2.pdf" enviado em 14/12/2026.
-- O produto já existia (desativado, sem textos); as fotos do Storage são mantidas.
-- Só entram dados que estão no catálogo. Sensor, campo de visão, profundidade de
-- campo e número de LEDs não constam, então ficam de fora.

update products set
  name = 'Boroscópio Profissional Articulado 360° - Borotec BT-400',
  description = 'Boroscópio profissional com sonda metálica de 6,0 mm articulada em 360°, câmera 1080p, tela IPS de 4,3″ removível e bateria de 5200 mAh (cerca de 6 h). Sonda de 1 a 5 m com IP67.',
  seo_title = 'Boroscópio Articulado 360° de 1 a 5 m | Borotec BT-400',
  seo_description = 'Boroscópio articulado BT-400: sonda metálica de 6,0 mm com articulação 360°, câmera 1080p, tela IPS 4,3" removível e 6 h de bateria. Peça orçamento.',
  probe = 'Ø6,0mm',
  cable = '5m',
  camera = '1080p',
  ip = 'IP67',
  active = true,
  updated_at = now()
where id = 'boroscopio-profissional-articulado-360-borotec-bt-400';

update product_details set
  features = $j$[
    {"label":"Articulação 360°","sublabel":"Sonda metálica","icon_name":"Waypoints"},
    {"label":"Câmera 1080p","sublabel":"Zoom digital 3x","icon_name":"Camera"},
    {"label":"Tela IPS 4,3\"","sublabel":"Removível","icon_name":"Monitor"},
    {"label":"Bateria 5200 mAh","sublabel":"Cerca de 6 h","icon_name":"Battery"}
  ]$j$::jsonb,
  specs_left = $j$[
    {"title":"Cabo e Sonda","icon_name":"Plug2","rows":[
      {"label":"Diâmetro da Sonda","value":"6,0 mm"},
      {"label":"Comprimento do Cabo","value":"1, 2, 3 ou 5 m"},
      {"label":"Revestimento da Sonda","value":"Metálico"}]},
    {"title":"Sistema de Câmera","icon_name":"Camera","rows":[
      {"label":"Resolução de Imagem","value":"1080p"},
      {"label":"Zoom Digital","value":"3x"}]},
    {"title":"Monitor / Display","icon_name":"Monitor","rows":[
      {"label":"Tipo de Tela","value":"IPS HD, removível"},
      {"label":"Tamanho da Tela","value":"4,3 polegadas"},
      {"label":"Idioma do sistema","value":"Inglês"}]},
    {"title":"Proteção e Resistência","icon_name":"Droplets","rows":[
      {"label":"Proteção IP da Câmera","value":"IP67 (somente a sonda)"},
      {"label":"Temperatura de Operação","value":"-10 °C a 85 °C"}]}
  ]$j$::jsonb,
  specs_right = $j$[
    {"title":"Articulação","icon_name":"Wrench","rows":[
      {"label":"Tipo de Articulação","value":"Ponta articulada"},
      {"label":"Ângulo de Articulação","value":"360°"}]},
    {"title":"Iluminação","icon_name":"Lightbulb","rows":[
      {"label":"Tipo de Iluminação","value":"LEDs na ponta da sonda"}]},
    {"title":"Gravação e Armazenamento","icon_name":"Video","rows":[
      {"label":"Cartão de Memória","value":"Cartão SD de 32 GB"}]},
    {"title":"Alimentação","icon_name":"Battery","rows":[
      {"label":"Tipo de Bateria","value":"Lítio recarregável"},
      {"label":"Capacidade da Bateria","value":"5200 mAh / 3,7 V"},
      {"label":"Autonomia","value":"Aproximadamente 6 horas"},
      {"label":"Conexão e Carregamento","value":"USB-C"}]}
  ]$j$::jsonb,
  applications = array[
    'Inspeção visual interna de motores, máquinas e componentes de difícil acesso',
    'Inspeção de soldas, desgaste, fissuras e corrosão em tubulações e dutos',
    'Inspeção interna de eixos e componentes de turbinas sem desmontagem',
    'Inspeção em galerias petroquímicas e redes de esgoto',
    'Manutenção automotiva: cilindros, câmaras de combustão e cavidades do motor',
    'Manutenção predial: paredes, forros, shafts e instalações embutidas'
  ]::text[],
  faqs = $j$[
    {"question":"Qual a diferença entre o BT-400 e o BT-300?","answer":"O BT-400 tem articulação de 360° na ponta da sonda, enquanto o BT-300 articula 180°. O BT-400 também tem bateria maior (5200 mAh, cerca de 6 horas contra 4 horas) e tela IPS removível. O BT-300 oferece ainda uma sonda mais fina, de 3,9 mm, para acessos estreitos."},
    {"question":"Quais comprimentos de sonda o BT-400 tem?","answer":"A sonda de 6,0 mm é oferecida com 1, 2, 3 ou 5 metros de comprimento."},
    {"question":"O BT-400 é à prova d'água?","answer":"A proteção IP67 vale somente para a sonda, que pode ter contato com água e óleo durante a inspeção. O monitor e o corpo do aparelho não têm essa proteção e devem ficar longe de água."},
    {"question":"Até que temperatura o BT-400 funciona?","answer":"A temperatura de operação vai de -10 °C a 85 °C. Para inspecionar motores ou máquinas ainda quentes, aguarde o equipamento esfriar até essa faixa."},
    {"question":"Quanto tempo dura a bateria e como as imagens são gravadas?","answer":"A bateria de lítio de 5200 mAh dura cerca de 6 horas e é recarregada pela porta USB-C. Fotos e vídeos ficam gravados em cartão SD de 32 GB."}
  ]$j$::jsonb,
  specs_description = $t$O BT-400 é um boroscópio portátil com sonda metálica de 6,0 mm articulada em 360°: a ponta da câmera é direcionada pelo operador para olhar atrás de cantos, palhetas e cavidades sem desmontar o equipamento. A câmera grava em 1080p, com zoom digital de 3x e LEDs na ponta da sonda para áreas escuras.

A sonda tem 1, 2, 3 ou 5 m de comprimento e proteção IP67; o monitor IPS de 4,3″ é removível e deve ser mantido longe de água. A bateria de 5200 mAh garante cerca de 6 horas de uso, com recarga por USB-C, e as imagens ficam em cartão SD de 32 GB.

Indicado para inspeção de motores, máquinas, turbinas, soldas e tubulações de pequeno diâmetro, na manutenção industrial, automotiva e predial. Se precisar de uma sonda mais fina, compare com o [BT-300](/linha-m/boroscopio-profissional-articulado-em-180-borotec-bt-300), que tem opção de 3,9 mm.$t$
where product_id = 'boroscopio-profissional-articulado-360-borotec-bt-400';

insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'Produto reativado: BT-400 (Linha M)', 'Boroscópio articulado 360° com textos, especificações e FAQ do catálogo');
