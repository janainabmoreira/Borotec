-- BT-S311B: remove da galeria as 2 fotos do fabricante que têm legenda/texto.
-- O produto fica só com a foto principal (bt-s311b-1.webp), já sem texto e em 800x600.
update products
   set gallery = '[]'
 where id = 'detector-de-gas-com-bomba-de-succao-bt-s311b';

select id, image_url, gallery from products
 where id = 'detector-de-gas-com-bomba-de-succao-bt-s311b';
