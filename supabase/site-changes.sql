-- =====================================================
-- BOROTEC — Registro de mudanças (aba Google do admin)
-- Cole no SQL Editor do Supabase e clique em Run. Pode rodar mais de uma vez.
-- =====================================================

CREATE TABLE IF NOT EXISTS site_changes (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  change_date  DATE NOT NULL,
  area         TEXT NOT NULL,            -- 'Site' | 'Google Ads' | 'Conteúdo' | 'Outro'
  title        TEXT NOT NULL,
  detail       TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE site_changes ENABLE ROW LEVEL SECURITY;

-- Só quem está logado no admin lê e escreve. Visitante não vê nada.
DROP POLICY IF EXISTS "admin_all_site_changes" ON site_changes;
CREATE POLICY "admin_all_site_changes" ON site_changes
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Mudanças já feitas (só entram se a tabela estiver vazia).
INSERT INTO site_changes (change_date, area, title, detail)
SELECT * FROM (VALUES
  ('2026-12-05'::date, 'Google Ads', 'Campanha de poços artesianos publicada', 'Início em 07/12, R$10/dia'),
  ('2026-12-08'::date, 'Google Ads', 'Termografia: orçamento para R$18/dia', 'Plano de subir para R$22 após a revisão'),
  ('2026-12-08'::date, 'Google Ads', 'Boroscópio: parceiros de pesquisa desligados, 17 negativas e ajustes de palavras', '"boroscópio industrial" reativada; "boroscópio" e "videoscópio" em frase'),
  ('2026-12-08'::date, 'Google Ads', '4 anúncios novos e 2 antigos pausados', '2 de boroscópio e 2 de termografia; pausados os que levavam para a página errada'),
  ('2026-12-08'::date, 'Conteúdo', 'Artigo: Manutenção preditiva', '/blog/manutencao-preditiva/'),
  ('2026-12-08'::date, 'Conteúdo', 'Artigo: NR-33 espaço confinado', '/blog/nr-33-espaco-confinado-detector-de-gas/'),
  ('2026-12-08'::date, 'Site', 'Robô BT700B publicado (Linha R)', 'Primeiro produto da Linha R')
) AS v(change_date, area, title, detail)
WHERE NOT EXISTS (SELECT 1 FROM site_changes);
