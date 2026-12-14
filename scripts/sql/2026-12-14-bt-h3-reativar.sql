-- BT-H3 (Linha T): reativado com o catálogo "BT-H3.pdf" enviado em 14/12/2026.
-- Regra da Linha T: IP68 vale para a cabeça de câmera; diâmetro mínimo de tubulação não é deduzido.
-- O monitor aparece como 10" no texto e 10.1" na imagem do catálogo: usado "10 polegadas".

update products set
  active = true,
  name = 'Boroscópio Industrial 360° para Tubulações de 60 a 180 m - Borotec BT-H3',
  description = 'Boroscópio para tubulações com cabo de fibra de vidro de 60 a 180 m, contador de metragem digital e monitor de 10″. Câmeras de 25 mm, 50 mm ou 50 mm rotativa 360°, com IP68.',
  seo_title = 'Boroscópio para Tubulação de 60 a 180 m | Borotec BT-H3',
  seo_description = 'Boroscópio BT-H3: cabo de 60 a 180 m, câmera de 25 ou 50 mm ou rotativa 360°, IP68, zoom 8x, monitor 10" e contador de metragem. Peça orçamento.',
  probe = 'Ø25/50mm', cable = '180m', camera = '1296p', ip = 'IP68', updated_at = now()
where id = 'boroscopio-industrial-360-para-tubulacoes-borotec-bt-h3';

update product_details set
  features = $j$[
    {"label":"Cabo de 60 a 180 m","sublabel":"Fibra de vidro, Ø 9 mm","icon_name":"Waypoints"},
    {"label":"Câmera rotativa 360°","sublabel":"Ou fixa de 25/50 mm","icon_name":"Camera"},
    {"label":"Monitor 10\"","sublabel":"Com teclado e joystick","icon_name":"Monitor"},
    {"label":"Contador digital","sublabel":"Metragem na tela","icon_name":"Ruler"}
  ]$j$::jsonb,
  specs_left = $j$[
    {"title":"Cabo e Carretel","icon_name":"Plug2","rows":[
      {"label":"Comprimentos","value":"60, 100, 120, 150 ou 180 metros","highlight":"accent"},
      {"label":"Diâmetro do cabo","value":"9 mm"},
      {"label":"Material do cabo","value":"Tubo de fibra de vidro"},
      {"label":"Tipo de Sonda","value":"Rígida (cabo de empurrar)"},
      {"label":"Contador de metragem","value":"Digital"}]},
    {"title":"Câmeras","icon_name":"Eye","rows":[
      {"label":"Opções de cabeça","value":"25 mm fixa, 50 mm fixa ou 50 mm rotativa 360°","highlight":"accent"},
      {"label":"Suportes da câmera de 25 mm","value":"45 mm e 125 mm"},
      {"label":"Suporte das câmeras de 50 mm","value":"85 mm"},
      {"label":"Ângulo de visão (FOV)","value":"110°"},
      {"label":"Zoom","value":"8x"},
      {"label":"Fonte luminosa","value":"LEDs com ajuste de intensidade"},
      {"label":"Classificação IP","value":"IP68, à prova d'água","highlight":"accent"}]}
  ]$j$::jsonb,
  specs_right = $j$[
    {"title":"Monitor e Gravação","icon_name":"Monitor","rows":[
      {"label":"Monitor","value":"10 polegadas, colorido, em maleta removível do carrinho"},
      {"label":"Controle","value":"Joystick para direcionar a câmera rotativa"},
      {"label":"Teclado","value":"Para escrever textos no vídeo"},
      {"label":"Resolução de vídeo","value":"1296p","highlight":"accent"},
      {"label":"Formato de imagem","value":"JPG"},
      {"label":"Formato de vídeo","value":"AVI"},
      {"label":"Armazenamento","value":"Cartão SD ou pen drive"}]},
    {"title":"Alimentação e Peso","icon_name":"Battery","rows":[
      {"label":"Bateria","value":"4500 mAh"},
      {"label":"Carregador","value":"Entrada 100 a 240 V CA, saída 12,6 V CC"},
      {"label":"Peso do kit","value":"Aprox. 33 kg (cada 10 m de cabo: 0,3 kg)"}]}
  ]$j$::jsonb,
  applications = array[
    'Inspeção de tubulações e drenos de longa distância',
    'Redes de esgoto e drenagem pluvial',
    'Dutos industriais',
    'Localização de obstruções, trincas e infiltrações',
    'Registro em vídeo com metragem para laudos'
  ]::text[],
  accessories_list = array['Carretel com carrinho e rodas','Maleta com monitor, teclado e joystick','Câmera (25 mm, 50 mm ou 50 mm rotativa 360°)','Suportes de centralização da câmera','Carregador']::text[],
  faqs = $j$[
    {"question":"Quais comprimentos de cabo o BT-H3 tem?","answer":"O BT-H3 é fornecido com cabo de fibra de vidro de 60, 100, 120, 150 ou 180 metros, com 9 mm de diâmetro e contador de metragem digital."},
    {"question":"Quais câmeras posso usar no BT-H3?","answer":"Há três opções: câmera fixa de 25 mm, câmera fixa de 50 mm ou câmera de 50 mm rotativa 360°, que é direcionada pelo joystick. A de 25 mm acompanha suportes de 45 e 125 mm, e as de 50 mm, suporte de 85 mm."},
    {"question":"O BT-H3 pode entrar em tubulação com água?","answer":"Sim. A câmera tem proteção IP68, à prova d'água. O monitor fica fora da tubulação, na maleta."},
    {"question":"Como a inspeção é gravada?","answer":"O BT-H3 grava vídeo AVI em 1296p e fotos JPG em cartão SD ou pen drive. Com o teclado, dá para escrever informações direto no vídeo, e o contador mostra a metragem de cada ponto."},
    {"question":"Qual a diferença entre o BT-H3 e o BT-1000?","answer":"O BT-H3 alcança até 180 m, com cabo de 9 mm, câmeras de 25 ou 50 mm (inclusive rotativa 360°) e monitor de 10\". O BT-1000 vai até 120 m, com cabo de 5 mm, cabeça de 17 ou 23 mm e monitor de 4,3\"."}
  ]$j$::jsonb,
  specs_description = $t$O BT-H3 é o boroscópio da Linha T para os percursos mais longos: o cabo de fibra de vidro, rígido e com 9 mm de diâmetro, vem com 60, 100, 120, 150 ou 180 m e tem contador de metragem digital, que mostra na tela a que distância está cada defeito. O conjunto fica num carrinho com rodas, e a maleta com o monitor sai do carrinho para ser usada ao lado.

São três opções de câmera, todas com proteção IP68: fixa de 25 mm, fixa de 50 mm ou de 50 mm rotativa 360°, direcionada pelo joystick para examinar a parede da tubulação. Os LEDs têm ajuste de intensidade, e o zoom de 8x ajuda a ver detalhes. Suportes de 45, 85 e 125 mm mantêm a câmera centralizada.

O monitor colorido de 10 polegadas grava vídeo em 1296p e fotos em cartão SD ou pen drive, e o teclado permite escrever informações no vídeo para o laudo. Para saber se a câmera passa na sua tubulação, informe o diâmetro interno, a menor abertura de acesso e as curvas à equipe técnica. Para trechos de até 120 m, compare com o [BT-1000](/linha-t/boroscopio-para-inspecao-em-tubulacao-10-a-120-metros-borotec-bt-1000).$t$
where product_id = 'boroscopio-industrial-360-para-tubulacoes-borotec-bt-h3';

insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'BT-H3 reativado (Linha T)', 'Ficha do catálogo: cabo de 60 a 180 m, câmeras de 25/50 mm ou rotativa 360°, monitor 10"');
