-- BT-8200 (Linha P): ficha revista com o manual do fabricante "V13-50PTS_user_manual.pdf" enviado em 14/12/2026.
-- Mudanças em relação à ficha anterior:
-- - resolução: o manual indica sensor 1/3" CMOS de 1,3 MP e monitor/gravação 1280x720 -> "HD 720p" (antes "Full HD");
-- - cabo: Ø 6,8 mm com 100, 150 ou 200 m (antes "30 m a 200 m", 5/6,5/8 mm);
-- - entram bateria (11,1 V 8800 mAh, 8 a 10 h), giro de ±180° sem fim, 6 LEDs, 5 a 50 °C, IP68, DVR e embalagem.
-- A vedação "até 100 m (10 bar)" não está no manual: foi mantida da ficha anterior (fonte de 02/10/2026).

update products set
  description = 'Câmera para inspeção de poço artesiano com cabeça pan tilt de 50 mm, giro de ±180° sem fim, foco manual e IP68. Carretel de 100, 150 ou 200 m com contador de metragem e monitor IPS de 13″ com DVR.',
  seo_description = 'Câmera para poço artesiano BT-8200: cabeça pan tilt de 50 mm com giro sem fim, IP68, carretel de 100 a 200 m e monitor 13" com DVR. Solicite orçamento!',
  probe = 'HD pan tilt', cable = 'Ø 50 mm', camera = 'Até 100 m (10 bar)', ip = '100 m a 200 m', updated_at = now()
where id = 'camera-inspecao-poco-artesiano-giro-bt-8200';

update product_details set
  features = $j$[
    {"label":"Pan tilt 50 mm","sublabel":"Giro ±180° sem fim","icon_name":"Camera"},
    {"label":"Monitor IPS 13\"","sublabel":"Com para-sol e DVR","icon_name":"Monitor"},
    {"label":"Cabo de 100 a 200 m","sublabel":"Contador de metragem","icon_name":"Waypoints"},
    {"label":"Bateria 8800 mAh","sublabel":"8 a 10 h de uso","icon_name":"Battery"}
  ]$j$::jsonb,
  specs_left = $j$[
    {"title":"Câmera","icon_name":"Camera","rows":[
      {"label":"Tipo","value":"Cabeça pan tilt com foco manual"},
      {"label":"Dimensões da cabeça","value":"Ø 50 mm x 154 mm"},
      {"label":"Giro","value":"±180°, rotação sem fim (slip ring)"},
      {"label":"Sensor","value":"1/3\" CMOS, 1,3 MP"},
      {"label":"Iluminação","value":"6 LEDs brancos, com ajuste de brilho"},
      {"label":"Material","value":"Aço inox 304"},
      {"label":"Proteção","value":"IP68"},
      {"label":"Vedação","value":"À prova d'água até 100 m (10 bar)","filter":true,"filter_value":"Até 100 m"},
      {"label":"Temperatura de operação","value":"5 °C a 50 °C"},
      {"label":"Guia centralizador","value":"Ø 85 mm ou 220 mm"}]},
    {"title":"Cabo e Carretel","icon_name":"Wrench","rows":[
      {"label":"Comprimento","value":"100 m, 150 m ou 200 m","filter":true,"filter_value":"100 m a 200 m"},
      {"label":"Cabo","value":"Flexível com núcleo de cobre, Ø 6,8 mm"},
      {"label":"Contador de metragem","value":"Na tela, em metros ou pés"},
      {"label":"Carretel","value":"Com alça, rodas e manivela"}]},
    {"title":"Alimentação","icon_name":"Battery","rows":[
      {"label":"Bateria","value":"11,1 V, 8800 mAh"},
      {"label":"Autonomia","value":"8 a 10 horas"},
      {"label":"Tempo de recarga","value":"6 horas"},
      {"label":"Carregador","value":"Entrada 100 a 240 V CA, saída 12,5 V CC 2 A"}]}
  ]$j$::jsonb,
  specs_right = $j$[
    {"title":"Monitor e Controle","icon_name":"Monitor","rows":[
      {"label":"Monitor","value":"IPS de 13\", 16:9, 1280x720, com para-sol"},
      {"label":"Controle","value":"Caixa DVR com joystick de giro e joystick de foco"},
      {"label":"Teclado","value":"Com ou sem fio, para escrever no vídeo"},
      {"label":"Controle remoto","value":"Gravar, fotografar e reproduzir"},
      {"label":"Áudio","value":"Microfone embutido e saída para fone"},
      {"label":"Idiomas do menu","value":"9, entre eles inglês e espanhol"}]},
    {"title":"Gravação e Armazenamento","icon_name":"Video","rows":[
      {"label":"Vídeo","value":"MP4 (H.264), com áudio"},
      {"label":"Foto","value":"JPEG"},
      {"label":"Armazenamento","value":"Pen drive ou HD USB (pen drive de 32 GB incluso)"},
      {"label":"Saída de vídeo","value":"Vídeo composto, para monitor externo"}]}
  ]$j$::jsonb,
  applications = array[
    'Inspeção de poços artesianos e tubulares',
    'Verificação de revestimento, filtros e conexões do poço',
    'Localização de obstruções e objetos caídos no poço',
    'Inspeção de reservatórios e tubulações de grande diâmetro',
    'Registro em vídeo com metragem para laudos de poço'
  ]::text[],
  accessories_list = array['Cabeça de câmera','Carretel com cabo','Caixa de controle DVR','Cabo de vídeo (6 pinos)','Cabo do contador de metragem (8 pinos)','Guia centralizador','Cabo de teste','Pen drive de 32 GB','Carregador','2 anéis de vedação','Fone de ouvido','Manual do usuário','Bolsa de ferramentas']::text[],
  faqs = $j$[
    {"question":"O que é a função pan tilt?","answer":"É o giro da cabeça da câmera, controlado por joystick na caixa DVR. No BT-8200 a cabeça gira ±180° com rotação sem fim, o que permite examinar as paredes do poço sem retirar e reposicionar a câmera."},
    {"question":"Quais comprimentos de cabo o BT-8200 tem?","answer":"O carretel vem com 100, 150 ou 200 metros de cabo flexível de 6,8 mm, e o contador mostra a metragem na tela, em metros ou pés."},
    {"question":"Até que profundidade o BT-8200 pode ser usado?","answer":"A câmera tem proteção IP68 e é vedada até 100 m de profundidade (10 bar). O comprimento do cabo vai até 200 m, conforme a configuração."},
    {"question":"Quanto tempo dura a bateria?","answer":"A bateria de 11,1 V e 8800 mAh dura de 8 a 10 horas e recarrega em cerca de 6 horas."},
    {"question":"Como a inspeção é gravada?","answer":"A caixa DVR grava vídeo MP4 com áudio e fotos JPEG em pen drive ou HD USB; um pen drive de 32 GB acompanha o equipamento. Com o teclado, dá para escrever informações direto na imagem."}
  ]$j$::jsonb,
  specs_description = $t$O BT-8200 é a câmera para inspeção de poço artesiano para quem precisa examinar as paredes do poço em detalhe. A cabeça pan tilt de 50 mm gira ±180° com rotação sem fim e tem foco manual, ambos comandados por joystick, para examinar revestimento, filtros e conexões sem retirar a câmera. Seis LEDs com ajuste de brilho iluminam o poço, e a cabeça tem proteção IP68.

O carretel vem com 100, 150 ou 200 m de cabo de 6,8 mm e contador de metragem na tela, para localizar cada defeito com precisão. A caixa de controle tem monitor IPS de 13″ com para-sol e grava vídeo MP4 com áudio e fotos em pen drive ou HD USB. O teclado permite escrever informações direto na imagem, o que agiliza os laudos.

A bateria de 8800 mAh dura de 8 a 10 horas. Acompanham guia centralizador, cabo de teste, pen drive de 32 GB, fone de ouvido e bolsa de ferramentas. Para poços mais profundos, compare com o [BT-8300](/linha-p/camera-inspecao-poco-profundo-bt-8300), com vedação até 300 m.$t$
where product_id = 'camera-inspecao-poco-artesiano-giro-bt-8200';

insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'Ficha do BT-8200 revista (Linha P)', 'Dados do manual do fabricante: HD 720p, cabo 6,8 mm de 100 a 200 m, bateria, DVR e embalagem');
