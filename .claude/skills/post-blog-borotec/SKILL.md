---
name: post-blog-borotec
description: Escreve e publica um post no blog do site borotec.com.br que traga leads, com fatos conferidos, links para os produtos da Borotec, FAQ, SQL no Supabase, deploy, indexação e registro na aba Google do admin. Use quando pedirem "escreve um post", "novo artigo no blog", "post sobre X", ou quando colarem um rascunho (de Perplexity, ChatGPT etc.) para virar post.
---

# Post no blog da Borotec

Responda sempre em português do Brasil. Escreva em PT-BR com frases curtas, para um público técnico: engenharia de manutenção, segurança do trabalho e compras industriais.

## 1. Pauta
- Se a usuária não deu tema, proponha 3 temas com intenção de compra ou de norma ligados a produtos que existem no site. Exemplos: "detector de H2S", "detector para posto de combustível", "aluguel de boroscópio".
- Antes de escrever, veja os posts que já existem e evite repetir assunto:
  `select id, title, category from blog_posts where active order by date desc;`
  Se o tema já tem um post, escreva sobre outro ângulo e coloque links entre os dois.
- Se a usuária colar um rascunho, use como base, mas confira cada fato. Rascunhos de IA erram números e normas.

## 2. Fatos
- Confira normas (NR-33, NR-10, NR-13, NR-20 etc.) no texto oficial. Uma fonte prática: `curl -sL https://www.guiatrabalhista.com.br/legislacao/nr/nr33.htm | iconv -f latin1 -t utf-8 | sed 's/<[^>]*>//g' | grep -i <termo>`.
- Cite o número do item. Se não achar a fonte, não afirme: escreva de forma neutra.
- **Não invente serviços da Borotec**, como calibração, aluguel, assistência ou prazos. Até a resposta do cliente (questionário em `entregas/questionario-borotec/site.html`), fale só do que está no site.
- Pegue as especificações dos produtos no Supabase, não da memória.

## 3. Produtos e links
- Busque os produtos que combinam com o tema em `products` (`id`, `name`, `category`, `active`).
- Formato das URLs:
  - Multigás: `/detector-de-gas/linha-multigas/detector-multigas-portatil/<id>/`
  - Monogás: `/detector-de-gas/linha-monogas/detector-monogas-portatil/<id>/`
  - Fixo: `/detector-de-gas/linha-fixa/detector-de-gas-fixo/<id>/`
  - Outras linhas: veja `product_lines.path` ou copie um link de um post antigo.
- Coloque de 5 a 10 links para produtos ou linhas, mais 1 ou 2 links para outros posts do blog e um CTA no final com `/contato`.
- **Teste todos os links** com curl. Todos precisam dar 200:
  `for u in $(grep -o 'href="/[^"]*"' arquivo.sql | cut -d'"' -f2 | sort -u); do echo "$(curl -s -o /dev/null -w '%{http_code}' https://borotec.com.br$u) $u"; done`

## 4. Estrutura do post
- `id` (slug): só minúsculas, sem acento, com hífens e a palavra-chave principal.
- `title`: até cerca de 50 caracteres, porque o site acrescenta " | BOROTEC".
- `excerpt`: até 155 caracteres. Ele vira a meta description.
- `category`: use uma das que já existem (`Segurança`, `Guia de Compra`, `Guia Técnico`, `Manutenção`, `Tecnologia`, `Inovação`).
- `author`: 'Equipe BOROTEC'. `date`: hoje. `read_time`: 'N min'.
- `image`: uma imagem do Storage que já exista. Por exemplo, `product_lines.image_url` da linha ligada ao tema, ou a foto de um produto.
- `content` em HTML:
  - um parágrafo de abertura com a palavra-chave em `<strong>`;
  - `<h2>` para as seções;
  - de preferência uma tabela de resumo no começo: `<table><tbody><tr><th><p>…</p></th>…`, com cada célula envolvida em `<p>`;
  - listas `<ul>`/`<ol>`;
  - uma seção final de CTA.
  - Não use `<h1>`: o título já é o h1 da página.
- `faqs`: de 5 a 7 itens `[{"q":"…","a":"…"}]`. Eles viram o schema FAQPage. As respostas devem fazer sentido sozinhas.

## 5. SQL
- Salve em `scripts/sql/AAAA-MM-DD-blog-<tema>.sql`. Use dollar-quoting (`$c$…$c$` no content, `$j$…$j$::jsonb` nas faqs) e termine com `on conflict (id) do nothing;`.
- Coloque links de volta em 1 ou 2 posts relacionados, acrescentando um parágrafo no final deles:
  ```sql
  update blog_posts set content = content || '<p>Veja também: <a href="/blog/<slug-novo>/">…</a>.</p>', updated_at = now()
  where id = '<post-antigo>' and content not like '%<slug-novo>%';
  ```
- Rode no Supabase com `execute_sql` (projeto `gmzpbiybcxnvlhxswqhp`). Se o SQL tiver mais de uns 20 KB, divida em partes.
- Confira o resultado:
  `select id, length(content), jsonb_array_length(faqs) from blog_posts where id in (...)`.

## 6. Publicar
- O prerender lê o Supabase durante o build, então o SQL precisa rodar antes do deploy.
- Rode `npm run deploy` em segundo plano. Ele demora uns 6 minutos e no final avisa o Bing pelo IndexNow sozinho.
- Depois confira no ar:
  - a URL responde 200;
  - o `<title>` está certo;
  - o `FAQPage` aparece;
  - a meta description aparece (`grep -o '<meta[^>]*description[^>]*>'`);
  - o post está no sitemap.

## 7. Depois de publicar
- Use a skill **indexar-borotec** para pedir a indexação do post no Google.
- Registre em `site_changes`:
  `insert into site_changes (change_date, area, title, detail) values (current_date, 'Conteúdo', 'Artigo: <título>', '/blog/<slug>/');`
- Commit e push só se a usuária pedir. Nesse caso, crie uma branch, faça o commit só do arquivo SQL, faça o merge `--no-ff` na main e o push. Nunca faça commit de `entregas/`, `print04.png` ou `.claude/settings.local.json`.

## Resposta final
Mande o link do post e diga:
- o que ele cobre;
- os produtos com link;
- o que foi conferido no ar;
- o que ficou de fora por falta de confirmação do cliente.
