---
name: indexar-borotec
description: Pede ao Google e ao Bing a indexação de páginas novas ou alteradas do site borotec.com.br. Reenvia o sitemap no Search Console, pede indexação de cada URL pela Inspeção de URL no Chrome da usuária, roda o IndexNow e registra a mudança na aba Google do admin. Use quando pedirem "indexar", "pedir indexação", "mandar pro Google", ou depois de publicar post, produto ou linha nova.
---

# Indexar páginas da Borotec

Responda sempre em português do Brasil.

## Antes de começar
1. Monte a lista de URLs. Se a usuária não passou nenhuma, use o que mudou desde a última indexação:
   - posts e produtos com `created_at` ou `updated_at` recentes no Supabase (projeto `gmzpbiybcxnvlhxswqhp`, tabelas `blog_posts` e `products`);
   - o `git log` dos últimos dias.
2. Confira que cada URL responde 200 no ar e está no sitemap:
   `curl -s -o /dev/null -w "%{http_code}" <url>` e `curl -s https://borotec.com.br/sitemap.xml | grep -c <slug>`.
   - Se a URL não estiver no ar, rode antes `npm run deploy` em segundo plano. O deploy publica o site e no final já avisa o Bing pelo IndexNow.
   - URLs de produto e post terminam com `/`.

## Google (Search Console, pelo Chrome da usuária)
- Propriedade: `sc-domain:borotec.com.br`. A usuária já está logada no Chrome, então não peça senha nem faça login por ela.
- **Sitemap:** abra `https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Aborotec.com.br`, digite `https://borotec.com.br/sitemap.xml` no campo e clique em ENVIAR. Confira o número de "Páginas encontradas".
- **Pedido de indexação, URL por URL:**
  1. Abra `https://search.google.com/search-console?resource_id=sc-domain%3Aborotec.com.br`. Não use o link direto `/inspect?id=`, que dá 404.
  2. Clique na caixa de busca do topo (por volta de x=736, y=32), digite a URL e pressione Enter.
  3. Espere uns 13 s e tire um screenshot.
  4. Clique em "SOLICITAR INDEXAÇÃO" (por volta de x=1290, y=382) e espere cerca de 30 s. O teste ao vivo demora.
  5. Confirme o aviso "Indexação solicitada" e feche em "Dispensar" (por volta de x=978, y=391–418).
  6. Para a próxima URL, dê triple_click na caixa de busca, digite e pressione Enter.
- Use `browser_batch` para cada URL. Feche a aba no final.
- **Limite:** cerca de 10 pedidos por dia. Priorize: posts novos, páginas de linha e depois produtos importantes. O resto entra pelo sitemap. Se aparecer "cota excedida", pare e anote quais URLs ficaram para o dia seguinte.
- A Indexing API do Google não serve para isso, porque é só para vagas de emprego. A conta de serviço da Edge Function `gsc` só lê dados. Por isso o pedido de indexação é feito pela interface.

## Bing (IndexNow)
- Rode `npm run indexnow`. Ele envia todas as URLs do sitemap. HTTP 200 ou 202 quer dizer que deu certo.
- A chave fica em `public/aa1fcf38b32144cb653b39868c6d473e.txt`.
- Se acabou de rodar o `npm run deploy`, não precisa: ele já faz isso no final.

## Registrar
Insira uma linha em `site_changes` pelo `execute_sql`. Ela aparece como uma marca laranja no gráfico da aba Google do admin:
```sql
insert into site_changes (change_date, area, title, detail)
values (current_date, 'Site', 'Indexação pedida: <resumo>', '<lista curta das URLs>');
```
Valores de `area`: `Site`, `Google Ads`, `Conteúdo` ou `Outro`.

## Resposta final
Diga quantas páginas o Google leu no sitemap, quais URLs tiveram a indexação pedida, quais ficaram para outro dia e o resultado do IndexNow.
