-- Liga/desliga de páginas no /admin → Páginas (já aplicado no Supabase em 14/12/2026).
alter table page_seo add column if not exists hidden boolean not null default false;
comment on column page_seo.hidden is 'true = página desativada: some do menu, rodapé e sitemap e mostra 404 (noindex). Controlado em /admin → Páginas.';
insert into page_seo (path, hidden) values ('/aplicacoes', true) on conflict (path) do update set hidden = true;
