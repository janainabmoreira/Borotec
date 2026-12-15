import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Loader2, RotateCcw, Save, Check, AlertTriangle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useProductLines } from '@/hooks/useProductLines';
import { defaultPageSeo, fetchPageSeo, TOGGLEABLE_PAGES, type PageSeoRow } from '@/hooks/usePageSeo';

// SEO (title e description) das páginas centrais do site. Produtos, linhas e
// artigos têm o SEO no próprio formulário; aqui ficam só as páginas-chave.
// Campo vazio = o site usa o texto padrão (mostrado como exemplo no campo).

const TITLE_MAX = 60;
const DESC_MAX = 155;

type PageDef = { path: string; label: string; hint: string };

const FIXED_BEFORE: PageDef[] = [
  { path: '/', label: 'Página inicial', hint: 'Home do site' },
];
const FIXED_AFTER: PageDef[] = [
  { path: '/aplicacoes', label: 'Aplicações', hint: 'Setores atendidos (saneamento etc.)' },
  { path: '/blog', label: 'Blog', hint: 'Lista de artigos' },
  { path: '/sobre', label: 'Sobre', hint: 'Página institucional' },
  { path: '/contato', label: 'Contato', hint: 'Formulário e canais de atendimento' },
];

type Draft = { title: string; description: string };

const Counter = ({ value, max }: { value: number; max: number }) => (
  <span className={`text-xs tabular-nums ${value > max ? 'text-red-400 font-semibold' : value > max * 0.9 ? 'text-amber-400' : 'text-primary-foreground/40'}`}>
    {value}/{max}
  </span>
);

const PagesSeoTab = () => {
  const { lines, loading: loadingLines } = useProductLines();
  const [rows, setRows] = useState<Record<string, PageSeoRow> | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tableMissing, setTableMissing] = useState(false);

  // Seções do menu (Boroscópios, Termografia, Detector de Gás...) vêm das linhas
  // cadastradas, então uma seção nova aparece aqui sozinha.
  const pages = useMemo<PageDef[]>(() => {
    const seen = new Map<string, PageDef>();
    for (const l of lines) {
      const path = `/${l.section_slug}`;
      if (!seen.has(path)) seen.set(path, { path, label: l.section_name, hint: 'Página da categoria no menu' });
    }
    return [...FIXED_BEFORE, ...seen.values(), ...FIXED_AFTER];
  }, [lines]);

  const load = async () => {
    const { error: err } = await supabase.from('page_seo').select('path').limit(1);
    setTableMissing(!!err);
    const data = await fetchPageSeo(true);
    setRows(data);
    setDrafts(Object.fromEntries(Object.values(data).map(r => [r.path, { title: r.seo_title ?? '', description: r.seo_description ?? '' }])));
  };

  useEffect(() => { load(); }, []);

  const draftOf = (path: string): Draft => drafts[path] ?? { title: rows?.[path]?.seo_title ?? '', description: rows?.[path]?.seo_description ?? '' };
  const setDraft = (path: string, patch: Partial<Draft>) =>
    setDrafts(prev => ({ ...prev, [path]: { ...draftOf(path), ...patch } }));

  const isDirty = (path: string) => {
    const d = draftOf(path);
    const r = rows?.[path];
    return d.title.trim() !== (r?.seo_title ?? '').trim() || d.description.trim() !== (r?.seo_description ?? '').trim();
  };

  const save = async (path: string, override?: Draft) => {
    const d = override ?? draftOf(path);
    setSaving(path); setError(null);
    const { error: err } = await supabase.from('page_seo').upsert({
      path,
      seo_title: d.title.trim() || null,
      seo_description: d.description.trim() || null,
    });
    setSaving(null);
    if (err) { setError(`Não foi possível salvar ${path}: ${err.message}`); return; }
    await load();
    setSaved(path);
    setTimeout(() => setSaved(s => (s === path ? null : s)), 2500);
  };

  const toggleHidden = async (path: string, hidden: boolean) => {
    const msg = hidden
      ? 'Desativar esta página? Ela sai do menu, do rodapé e do sitemap, e o endereço passa a mostrar "página não encontrada".'
      : 'Reativar esta página? Ela volta ao menu, ao rodapé e ao sitemap.';
    if (!confirm(msg)) return;
    setSaving(path); setError(null);
    const { error: err } = await supabase.from('page_seo').upsert({ path, hidden });
    setSaving(null);
    if (err) { setError(`Não foi possível alterar ${path}: ${err.message}`); return; }
    await load();
    setSaved(path);
    setTimeout(() => setSaved(s => (s === path ? null : s)), 2500);
  };

  const restore = (path: string) => {
    if (!confirm('Voltar esta página para o texto padrão do site?')) return;
    const empty = { title: '', description: '' };
    setDraft(path, empty);
    save(path, empty);
  };

  if (rows === null || loadingLines) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-cyan" /></div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-primary-foreground flex items-center gap-2">
          <Globe className="w-6 h-6 text-accent" />
          Páginas (SEO)
        </h1>
        <p className="text-primary-foreground/50 text-sm mt-1 max-w-3xl">
          Título e descrição que o Google mostra para as páginas centrais do site. Campo vazio usa o texto padrão,
          que aparece em cinza dentro do campo. Produtos, linhas e artigos têm o SEO no formulário de cada um.
        </p>
        <p className="text-primary-foreground/40 text-xs mt-2 max-w-3xl">
          Dica: título com até {TITLE_MAX} caracteres e descrição com até {DESC_MAX}, senão o Google corta. As mudanças
          aparecem no navegador na hora; o HTML que o Google lê é atualizado na próxima publicação do site.
        </p>
      </div>

      {tableMissing && (
        <div className="mb-6 flex gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>A tabela <code>page_seo</code> ainda não existe no Supabase. Rode o SQL <code>scripts/sql/2026-12-12-page-seo.sql</code> no SQL Editor para poder salvar.</span>
        </div>
      )}
      {error && (
        <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">{error}</div>
      )}

      <div className="space-y-5">
        {pages.map(({ path, label, hint }) => {
          const def = defaultPageSeo(path, label);
          const d = draftOf(path);
          const shownTitle = d.title.trim() || def.title;
          const shownDesc = d.description.trim() || def.description;
          const custom = !!(rows[path]?.seo_title || rows[path]?.seo_description);
          const toggleable = TOGGLEABLE_PAGES.includes(path);
          const hidden = !!rows[path]?.hidden;
          return (
            <div key={path} className="bg-navy-dark/40 border border-primary-foreground/10 rounded-2xl p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-primary-foreground flex items-center gap-2">
                    {label}
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${custom ? 'bg-cyan/15 text-cyan' : 'bg-primary-foreground/10 text-primary-foreground/50'}`}>
                      {custom ? 'Personalizado' : 'Texto padrão'}
                    </span>
                    {toggleable && (
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${hidden ? 'bg-red-400/15 text-red-300' : 'bg-emerald-400/15 text-emerald-300'}`}>
                        {hidden ? 'Desativada' : 'No ar'}
                      </span>
                    )}
                  </h2>
                  <p className="text-primary-foreground/40 text-xs mt-0.5">{hint} · <span className="font-mono">{path}</span></p>
                </div>
                <div className="flex items-center gap-4">
                  {toggleable && (
                    <label className="flex items-center gap-2 text-xs text-primary-foreground/70 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        role="switch"
                        checked={!hidden}
                        disabled={saving === path || tableMissing}
                        onChange={e => toggleHidden(path, !e.target.checked)}
                        className="peer sr-only"
                      />
                      <span className={`relative inline-block w-9 h-5 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-cyan ${hidden ? 'bg-primary-foreground/20' : 'bg-emerald-500'}`}>
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${hidden ? '' : 'translate-x-4'}`} />
                      </span>
                      Página ativa
                    </label>
                  )}
                  <Link to={path} target="_blank" className="flex items-center gap-1.5 text-xs text-primary-foreground/50 hover:text-cyan">
                    <ExternalLink className="w-3.5 h-3.5" /> Ver página
                  </Link>
                </div>
              </div>

              <label className="block mb-4">
                <span className="flex items-center justify-between text-xs font-medium text-primary-foreground/60 mb-1.5">
                  Título (title) <Counter value={shownTitle.length} max={TITLE_MAX} />
                </span>
                <input
                  value={d.title}
                  onChange={e => setDraft(path, { title: e.target.value })}
                  placeholder={def.title}
                  className="w-full bg-charcoal border border-primary-foreground/15 rounded-lg px-3 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-cyan"
                />
              </label>

              <label className="block mb-4">
                <span className="flex items-center justify-between text-xs font-medium text-primary-foreground/60 mb-1.5">
                  Descrição (meta description) <Counter value={shownDesc.length} max={DESC_MAX} />
                </span>
                <textarea
                  value={d.description}
                  onChange={e => setDraft(path, { description: e.target.value })}
                  placeholder={def.description}
                  rows={3}
                  className="w-full bg-charcoal border border-primary-foreground/15 rounded-lg px-3 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-cyan resize-y"
                />
              </label>

              {/* Prévia de como fica no Google */}
              <div className="rounded-xl bg-white p-4 mb-4">
                <p className="text-[12px] text-[#202124]">borotec.com.br{path === '/' ? '' : ` › ${path.replace(/^\//, '')}`}</p>
                <p className="text-[18px] leading-snug text-[#1a0dab] truncate">{shownTitle}</p>
                <p className="text-[13px] leading-snug text-[#4d5156] line-clamp-2">{shownDesc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => save(path)}
                  disabled={!isDirty(path) || saving === path || tableMissing}
                  className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white font-semibold text-sm rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {saving === path ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Salvar
                </button>
                {custom && (
                  <button
                    onClick={() => restore(path)}
                    disabled={saving === path}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" /> Voltar ao padrão
                  </button>
                )}
                {saved === path && (
                  <span className="flex items-center gap-1.5 text-sm text-emerald-400"><Check className="w-4 h-4" /> Salvo</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PagesSeoTab;
