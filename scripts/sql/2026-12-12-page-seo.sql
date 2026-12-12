-- SEO das páginas centrais (home, /boroscopios, /termografia, /detector-de-gas,
-- blog, sobre, contato), editado em /admin → "Páginas (SEO)".
-- Linha sem registro ou campo vazio = o site usa o texto padrão do código
-- (src/seo/routes.ts), então rodar este SQL não muda nada no site até alguém
-- salvar um texto no admin.

CREATE TABLE IF NOT EXISTS page_seo (
  path             TEXT PRIMARY KEY,          -- '/', '/boroscopios', '/contato'...
  seo_title        TEXT,
  seo_description  TEXT,
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS page_seo_updated_at ON page_seo;
CREATE TRIGGER page_seo_updated_at
  BEFORE UPDATE ON page_seo
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE page_seo ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_page_seo" ON page_seo;
CREATE POLICY "public_read_page_seo"
  ON page_seo FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "admin_all_page_seo" ON page_seo;
CREATE POLICY "admin_all_page_seo"
  ON page_seo FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Conferência: deve voltar 0 linhas e sem erro.
SELECT * FROM page_seo;
