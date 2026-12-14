-- BT-100 (Linha M): reativado com os dados do catálogo "BT-100.pdf" enviado em 14/12/2026.
-- O produto já existia (desativado, sem textos); as fotos do Storage são mantidas.
-- Uma foto antiga da galeria fala em "câmera dupla", o que o catálogo não cita: não entra no texto.

update products set
  name = 'Boroscópio Profissional com Sonda Semirrígida - Borotec BT-100',
  description = 'Boroscópio profissional com sonda semirrígida de 5,5 ou 8 mm, câmera 1080p, tela LCD de 4,3″ e 6 LEDs. Cabo de 2, 5 ou 7 m, IP67 na sonda e acessórios de gancho, ímã e espelho.',
  seo_title = 'Boroscópio com Sonda Semirrígida de até 7 m | Borotec BT-100',
  seo_description = 'Boroscópio BT-100: sonda semirrígida de 5,5 ou 8 mm com 2, 5 ou 7 m, câmera 1080p, tela LCD 4,3", 6 LEDs e IP67 na sonda. Acompanha gancho, ímã e espelho.',
  probe = 'Ø5,5/8mm', cable = '7m', camera = '1080p', ip = 'IP67', active = true, updated_at = now()
where id = 'boroscopio-profissional-de-camera-borotec-bt-100';

update product_details set
  features = $j$[
    {"label":"Câmera 1080p","sublabel":"Zoom digital 4x","icon_name":"Camera"},
    {"label":"Tela LCD 4,3\"","sublabel":"11 idiomas","icon_name":"Monitor"},
    {"label":"Sonda semirrígida","sublabel":"5,5 ou 8 mm, até 7 m","icon_name":"Plug2"},
    {"label":"IP67","sublabel":"Apenas na sonda","icon_name":"Droplets"}
  ]$j$::jsonb,
  specs_left = $j$[
    {"title":"Cabo e Sonda","icon_name":"Plug2","rows":[
      {"label":"Diâmetro da Sonda","value":"5,5 mm ou 8,0 mm"},
      {"label":"Comprimento do Cabo","value":"2, 5 ou 7 m"},
      {"label":"Tipo de Sonda","value":"Semirrígida, sem articulação"},
      {"label":"Revestimento da Sonda","value":"Metálico"}]},
    {"title":"Sistema de Câmera","icon_name":"Camera","rows":[
      {"label":"Resolução de Imagem","value":"1080p"},
      {"label":"Zoom Digital","value":"4x"}]},
    {"title":"Monitor / Display","icon_name":"Monitor","rows":[
      {"label":"Tipo de Tela","value":"LCD"},
      {"label":"Tamanho da Tela","value":"4,3 polegadas"},
      {"label":"Idioma do sistema","value":"11 idiomas"}]},
    {"title":"Proteção e Resistência","icon_name":"Droplets","rows":[
      {"label":"Proteção IP da Câmera","value":"IP67 (somente a sonda)"},
      {"label":"Temperatura de Operação","value":"-10 °C a 50 °C"}]}
  ]$j$::jsonb,
  specs_right = $j$[
    {"title":"Iluminação","icon_name":"Lightbulb","rows":[
      {"label":"Tipo de Iluminação","value":"LEDs na ponta da sonda"},
      {"label":"Número de LEDs","value":"6 LEDs"}]},
    {"title":"Alimentação","icon_name":"Battery","rows":[
      {"label":"Tipo de Bateria","value":"Lítio recarregável"},
      {"label":"Capacidade da Bateria","value":"3000 mAh / 3,7 V"},
      {"label":"Autonomia","value":"Aproximadamente 4 horas"},
      {"label":"Conexão e Carregamento","value":"USB-C"}]},
    {"title":"Acessórios da Ponta","icon_name":"Wrench","rows":[
      {"label":"Inclusos","value":"Tampa, espelho lateral, gancho e ímã"}]}
  ]$j$::jsonb,
  applications = array[
    'Inspeção de soldas, desgaste, fissuras e corrosão em tubulações e dutos',
    'Inspeção em galerias petroquímicas e redes de esgoto',
    'Inspeção interna de eixos e componentes de turbinas sem desmontagem',
    'Manutenção automotiva: motor, cavidades e componentes de difícil acesso',
    'Manutenção predial: paredes, forros, shafts e instalações embutidas',
    'Recuperação de pequenas peças com gancho ou ímã'
  ]::text[],
  accessories_list = array['Tampa de proteção da ponta','Espelho lateral','Gancho','Ímã']::text[],
  faqs = $j$[
    {"question":"A sonda do BT-100 articula?","answer":"Não. A sonda do BT-100 é semirrígida: mantém a forma que o operador dá a ela, mas não tem comando de articulação na ponta. Para direcionar a câmera dentro do equipamento, veja o BT-300 (180°) ou o BT-400 (360°)."},
    {"question":"Quais diâmetros e comprimentos de sonda o BT-100 tem?","answer":"A sonda tem 5,5 mm ou 8,0 mm de diâmetro, com 2, 5 ou 7 metros de comprimento."},
    {"question":"Para que servem os acessórios da ponta?","answer":"O BT-100 vem com tampa, espelho lateral, gancho e ímã. O espelho permite ver para o lado, e o gancho e o ímã ajudam a recuperar pequenas peças, como parafusos, anéis e chaves, em locais de difícil acesso."},
    {"question":"O BT-100 é à prova d'água?","answer":"A proteção IP67 vale somente para a sonda, que pode ter contato com água durante a inspeção. O monitor deve ficar longe de água."},
    {"question":"Quanto tempo dura a bateria?","answer":"A bateria de lítio de 3000 mAh dura cerca de 4 horas e é recarregada pela porta USB-C."}
  ]$j$::jsonb,
  specs_description = $t$O BT-100 é um boroscópio portátil de entrada com sonda semirrígida: o cabo mantém a forma dada pelo operador, o que facilita guiar a câmera por cavidades, dutos e motores sem desmontagem. A câmera grava em 1080p, com zoom digital de 4x e 6 LEDs na ponta para áreas escuras, e a imagem aparece numa tela LCD de 4,3″ com 11 idiomas.

A sonda tem 5,5 ou 8,0 mm de diâmetro, 2, 5 ou 7 m de comprimento e proteção IP67. Acompanham tampa, espelho lateral, gancho e ímã, para olhar de lado e recuperar pequenas peças. A bateria de 3000 mAh dura cerca de 4 horas, com recarga por USB-C.

Indicado para inspeções rápidas em tubulações, galerias, turbinas e na manutenção automotiva e predial. Quando for preciso direcionar a ponta da câmera, compare com o [BT-300](/linha-m/boroscopio-profissional-articulado-em-180-borotec-bt-300) e o [BT-400](/linha-m/boroscopio-profissional-articulado-360-borotec-bt-400).$t$
where product_id = 'boroscopio-profissional-de-camera-borotec-bt-100';

insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'Produto reativado: BT-100 (Linha M)', 'Boroscópio com sonda semirrígida, textos, especificações e FAQ do catálogo');
