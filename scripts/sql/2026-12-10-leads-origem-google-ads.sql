-- Corrige a origem dos leads de Google Ads gravados como "direto" (10/12/2026)
-- Até hoje o site marcava "direto" quando o anúncio trazia só o gclid (sem UTMs).
-- Rode no Supabase: SQL Editor > New query > cole tudo > Run.
-- Pode rodar de novo sem problema: só mexe em lead com gclid e origem vazia ou "direto".

-- 1. Conferência antes: quais leads serão corrigidos
select id, created_at, name, utm_source, utm_medium
from public.leads
where gclid is not null and gclid <> ''
  and (utm_source is null or utm_source = '' or utm_source = 'direto')
order by created_at desc;

-- 2. Correção
update public.leads
set utm_source = 'google',
    utm_medium = 'cpc'
where gclid is not null and gclid <> ''
  and (utm_source is null or utm_source = '' or utm_source = 'direto');

-- 3. Conferência depois: deve voltar 0 linhas
select count(*) as ainda_direto_com_gclid
from public.leads
where gclid is not null and gclid <> ''
  and (utm_source is null or utm_source = '' or utm_source = 'direto');
