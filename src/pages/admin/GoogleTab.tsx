// Aba "Google" do admin: Search Console (via Edge Function "gsc") + registro
// de mudanças (tabela site_changes), com as mudanças marcadas no gráfico.
// Carregada sob demanda (React.lazy) para o recharts não entrar no bundle do site.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts';
import {
  Search, Loader2, RefreshCw, TrendingUp, TrendingDown, MousePointerClick, Eye, Percent, Hash,
  Plus, Trash2, Flag, AlertTriangle, ExternalLink,
} from 'lucide-react';

type Metrics = { clicks: number; impressions: number; ctr: number; position: number };
type GscData = {
  site: string;
  period: { startDate: string; endDate: string; prevStart: string; prevEnd: string };
  totals: Metrics;
  prevTotals: Metrics;
  byDate: (Metrics & { date: string })[];
  topQueries: (Metrics & { query: string })[];
  opportunities: (Metrics & { query: string })[];
  topPages: (Metrics & { page: string })[];
};
type Change = { id: string; change_date: string; area: string; title: string; detail: string | null };

const AREAS = ['Site', 'Conteúdo', 'Google Ads', 'Outro'];
const PERIODS = [
  { id: 7, label: '7 dias' },
  { id: 28, label: '28 dias' },
  { id: 90, label: '3 meses' },
  { id: 365, label: '12 meses' },
];

const nf = new Intl.NumberFormat('pt-BR');
const nf1 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pct = (v: number) => `${nf1.format(v * 100)}%`;
const isoLocal = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const br = (iso: string) => iso.split('-').reverse().join('/');
const shortBr = (iso: string) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const pathOf = (url: string) => { try { return new URL(url).pathname; } catch { return url; } };

// O Search Console tem ~2 dias de atraso: o período termina 2 dias antes de hoje.
const rangeFor = (days: number) => {
  const end = new Date(); end.setDate(end.getDate() - 2);
  const start = new Date(end); start.setDate(start.getDate() - (days - 1));
  return { startDate: isoLocal(start), endDate: isoLocal(end) };
};

const ERROR_TEXT: Record<string, string> = {
  nao_configurado: 'A ligação com o Google ainda não foi configurada.',
  sem_permissao: 'O Google recusou o acesso: a conta de serviço ainda não foi adicionada como usuária no Search Console, ou GSC_SITE_URL não bate com a propriedade.',
  nao_autenticado: 'Sua sessão expirou. Saia e entre de novo no admin.',
  periodo_invalido: 'Período inválido.',
  erro_google: 'O Google respondeu com erro.',
};

const Card = ({ icon: Icon, label, value, prev, better }: {
  icon: React.ElementType; label: string; value: string; prev?: { delta: number; text: string }; better?: 'up' | 'down';
}) => {
  const good = prev && prev.delta !== 0 ? (better === 'down' ? prev.delta < 0 : prev.delta > 0) : null;
  return (
    <div className="bg-navy-dark/40 border border-primary-foreground/10 rounded-xl p-5 min-w-0">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-cyan" />
        <span className="text-xs text-primary-foreground/40 uppercase tracking-wide">{label}</span>
      </div>
      <p className="font-heading text-3xl font-black text-primary-foreground tabular-nums">{value}</p>
      {prev && (
        <p className={`text-xs mt-1 flex items-center gap-1 ${good === null ? 'text-primary-foreground/40' : good ? 'text-emerald-400' : 'text-red-400'}`}>
          {prev.delta > 0 ? <TrendingUp className="w-3 h-3" /> : prev.delta < 0 ? <TrendingDown className="w-3 h-3" /> : null}
          {prev.text} <span className="text-primary-foreground/30">vs período anterior</span>
        </p>
      )}
    </div>
  );
};

const deltaPct = (cur: number, prev: number) => {
  if (!prev) return { delta: cur ? 1 : 0, text: cur ? 'novo' : 'sem mudança' };
  const d = (cur - prev) / prev;
  return { delta: d, text: `${d > 0 ? '+' : ''}${nf1.format(d * 100)}%` };
};
const deltaAbs = (cur: number, prev: number, fmt: (v: number) => string) => {
  const d = cur - prev;
  return { delta: Math.abs(d) < 0.05 ? 0 : d, text: `${d > 0 ? '+' : ''}${fmt(d)}` };
};

const Table = ({ title, sub, rows, keyLabel, keyOf, link }: {
  title: string; sub?: string; rows: (Metrics & Record<string, unknown>)[]; keyLabel: string;
  keyOf: (r: Record<string, unknown>) => string; link?: (r: Record<string, unknown>) => string;
}) => {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, 15);
  return (
    <div className="bg-navy-dark/40 border border-primary-foreground/10 rounded-xl p-5 min-w-0">
      <h2 className="font-heading font-bold text-primary-foreground">{title}</h2>
      {sub && <p className="text-xs text-primary-foreground/40 mt-1 mb-3">{sub}</p>}
      {rows.length === 0 ? (
        <p className="text-sm text-primary-foreground/40 mt-3">Sem dados no período.</p>
      ) : (
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-primary-foreground/40 border-b border-primary-foreground/10">
                <th className="py-2 pr-3 font-medium">{keyLabel}</th>
                <th className="py-2 px-2 font-medium text-right">Cliques</th>
                <th className="py-2 px-2 font-medium text-right">Impressões</th>
                <th className="py-2 px-2 font-medium text-right">CTR</th>
                <th className="py-2 pl-2 font-medium text-right">Posição</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r, i) => (
                <tr key={i} className="border-b border-primary-foreground/5 text-primary-foreground/80">
                  <td className="py-2 pr-3 max-w-[22rem] truncate" title={keyOf(r)}>
                    {link ? (
                      <a href={link(r)} target="_blank" rel="noopener noreferrer" className="hover:text-cyan inline-flex items-center gap-1">
                        {keyOf(r)} <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    ) : keyOf(r)}
                  </td>
                  <td className="py-2 px-2 text-right tabular-nums">{nf.format(r.clicks)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{nf.format(r.impressions)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{pct(r.ctr)}</td>
                  <td className="py-2 pl-2 text-right tabular-nums">{nf1.format(r.position)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length > 15 && (
            <button onClick={() => setAll(!all)} className="mt-3 text-xs text-cyan hover:underline">
              {all ? 'Mostrar menos' : `Mostrar todas (${rows.length})`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const SetupHelp = ({ code, detail }: { code: string; detail?: string }) => (
  <div className="bg-navy-dark/40 border border-amber-400/30 rounded-xl p-6">
    <div className="flex items-center gap-2 text-amber-300 font-medium mb-2">
      <AlertTriangle className="w-4 h-4" /> {ERROR_TEXT[code] ?? 'Não foi possível ler o Search Console.'}
    </div>
    {detail && <p className="text-xs text-primary-foreground/40 mb-3 break-words">{detail}</p>}
    {(code === 'nao_configurado' || code === 'sem_permissao') && (
      <ol className="text-sm text-primary-foreground/70 list-decimal pl-5 space-y-1">
        <li>No Google Cloud, crie uma conta de serviço e baixe a chave JSON (grátis, sem cartão).</li>
        <li>Ative a "Google Search Console API" no mesmo projeto.</li>
        <li>No Search Console da Borotec, em Configurações → Usuários e permissões, adicione o e-mail da conta de serviço com permissão "Restrita".</li>
        <li>No Supabase, em Edge Functions → Secrets, crie GSC_SERVICE_ACCOUNT (o JSON inteiro) e GSC_SITE_URL (a propriedade, ex.: sc-domain:borotec.com.br).</li>
      </ol>
    )}
  </div>
);

const ChangesPanel = ({ changes, reload }: { changes: Change[]; reload: () => void }) => {
  const [form, setForm] = useState({ change_date: isoLocal(new Date()), area: 'Site', title: '', detail: '' });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true); setErr(null);
    const { error } = await supabase.from('site_changes').insert({
      change_date: form.change_date, area: form.area, title: form.title.trim(), detail: form.detail.trim() || null,
    });
    setSaving(false);
    if (error) { setErr(error.message); return; }
    setForm((f) => ({ ...f, title: '', detail: '' }));
    reload();
  };
  const remove = async (c: Change) => {
    if (!window.confirm(`Apagar a mudança "${c.title}"?`)) return;
    const { error } = await supabase.from('site_changes').delete().eq('id', c.id);
    if (error) setErr(error.message); else reload();
  };

  const input = 'bg-charcoal border border-primary-foreground/10 rounded-lg px-3 py-2 text-sm text-primary-foreground focus:outline-none focus:border-cyan/50';
  return (
    <div className="bg-navy-dark/40 border border-primary-foreground/10 rounded-xl p-5">
      <h2 className="font-heading font-bold text-primary-foreground flex items-center gap-2"><Flag className="w-4 h-4 text-accent" /> Registro de mudanças</h2>
      <p className="text-xs text-primary-foreground/40 mt-1 mb-4">Cada mudança aparece como uma linha laranja no gráfico, para comparar o antes e o depois.</p>
      <form onSubmit={add} className="grid gap-2 md:grid-cols-[9rem_9rem_1fr_1fr_auto] mb-4">
        <input type="date" required value={form.change_date} onChange={(e) => setForm({ ...form, change_date: e.target.value })} className={input} aria-label="Data" />
        <select value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className={input} aria-label="Área">
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
        <input placeholder="O que mudou" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={input} />
        <input placeholder="Detalhe (opcional)" value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} className={input} />
        <button disabled={saving} className="bg-cyan/20 text-cyan border border-cyan/30 rounded-lg px-3 py-2 text-sm font-medium hover:bg-cyan/30 disabled:opacity-50 flex items-center justify-center gap-1">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Registrar
        </button>
      </form>
      {err && <p className="text-xs text-red-400 mb-3">{err.includes('site_changes') ? 'A tabela de mudanças ainda não existe: rode o arquivo supabase/site-changes.sql no SQL Editor do Supabase.' : err}</p>}
      {changes.length === 0 ? (
        <p className="text-sm text-primary-foreground/40">Nenhuma mudança registrada.</p>
      ) : (
        <ul className="divide-y divide-primary-foreground/5">
          {changes.map((c) => (
            <li key={c.id} className="py-2 flex items-start gap-3 text-sm">
              <span className="text-primary-foreground/40 tabular-nums w-20 shrink-0">{br(c.change_date)}</span>
              <span className="text-xs px-2 py-0.5 rounded-full border border-primary-foreground/15 text-primary-foreground/60 shrink-0">{c.area}</span>
              <span className="flex-1 min-w-0">
                <span className="text-primary-foreground/90">{c.title}</span>
                {c.detail && <span className="block text-xs text-primary-foreground/40 break-words">{c.detail}</span>}
              </span>
              <button onClick={() => remove(c)} className="p-1 text-primary-foreground/30 hover:text-red-400" title="Apagar"><Trash2 className="w-4 h-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const GoogleTab = () => {
  const [days, setDays] = useState(28);
  const [data, setData] = useState<GscData | null>(null);
  const [error, setError] = useState<{ code: string; detail?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [changes, setChanges] = useState<Change[]>([]);

  const loadChanges = useCallback(async () => {
    const { data: rows } = await supabase.from('site_changes').select('*').order('change_date', { ascending: false });
    setChanges((rows ?? []) as Change[]);
  }, []);

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    const { data: res, error: err } = await supabase.functions.invoke('gsc', { body: rangeFor(days) });
    if (err) {
      let code = 'erro_google'; let detail: string | undefined = err.message;
      try {
        const ctx = (err as { context?: Response }).context;
        if (ctx && typeof ctx.json === 'function') { const b = await ctx.json(); code = b.error ?? code; detail = b.detail; }
      } catch { /* resposta sem JSON */ }
      if (/Failed to send|NOT_FOUND|404/i.test(err.message) && code === 'erro_google') { code = 'nao_configurado'; detail = 'A função "gsc" ainda não foi publicada no Supabase.'; }
      setError({ code, detail }); setData(null);
    } else {
      setData(res as GscData);
    }
    setLoading(false);
  }, [days]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { loadChanges(); }, [loadChanges]);

  const marks = useMemo(() => {
    if (!data) return [];
    const byDay = new Map<string, string[]>();
    changes.filter((c) => c.change_date >= data.period.startDate && c.change_date <= data.period.endDate)
      .forEach((c) => byDay.set(c.change_date, [...(byDay.get(c.change_date) ?? []), c.title]));
    return [...byDay.entries()].map(([date, titles]) => ({ date, titles }));
  }, [data, changes]);

  const chartData = useMemo(() => {
    if (!data) return [];
    const m = new Map(marks.map((k) => [k.date, k.titles]));
    return data.byDate.map((d) => ({ ...d, mudancas: m.get(d.date) }));
  }, [data, marks]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-primary-foreground flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan" /> Google — Search Console
          </h1>
          <p className="text-sm text-primary-foreground/40 mt-1">
            Como o site aparece nas buscas do Google.
            {data && <> Período: {br(data.period.startDate)} a {br(data.period.endDate)} (o Google atualiza com ~2 dias de atraso).</>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 bg-navy-dark/40 border border-primary-foreground/10 rounded-xl p-1">
            {PERIODS.map((p) => (
              <button key={p.id} onClick={() => setDays(p.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${days === p.id ? 'bg-charcoal text-primary-foreground shadow-sm' : 'text-primary-foreground/50 hover:text-primary-foreground'}`}>
                {p.label}
              </button>
            ))}
          </div>
          <button onClick={load} disabled={loading} className="p-2 text-primary-foreground/40 hover:text-cyan disabled:opacity-40" title="Atualizar">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {loading && !data && (
        <div className="flex items-center gap-2 text-primary-foreground/40 py-10 justify-center"><Loader2 className="w-5 h-5 animate-spin" /> Consultando o Google…</div>
      )}
      {error && <SetupHelp code={error.code} detail={error.detail} />}

      {data && (
        <>
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            <Card icon={MousePointerClick} label="Cliques" value={nf.format(data.totals.clicks)} prev={deltaPct(data.totals.clicks, data.prevTotals.clicks)} better="up" />
            <Card icon={Eye} label="Impressões" value={nf.format(data.totals.impressions)} prev={deltaPct(data.totals.impressions, data.prevTotals.impressions)} better="up" />
            <Card icon={Percent} label="CTR médio" value={pct(data.totals.ctr)} prev={deltaAbs(data.totals.ctr * 100, data.prevTotals.ctr * 100, (v) => `${nf1.format(v)} p.p.`)} better="up" />
            <Card icon={Hash} label="Posição média" value={data.totals.position ? nf1.format(data.totals.position) : '—'} prev={data.prevTotals.position ? deltaAbs(data.totals.position, data.prevTotals.position, nf1.format) : undefined} better="down" />
          </div>

          <div className="bg-navy-dark/40 border border-primary-foreground/10 rounded-xl p-5">
            <h2 className="font-heading font-bold text-primary-foreground">Cliques e impressões por dia</h2>
            <p className="text-xs text-primary-foreground/40 mt-1 mb-4">
              <span className="text-cyan">●</span> cliques (eixo da esquerda) · <span className="text-primary-foreground/60">●</span> impressões (eixo da direita) · <span className="text-orange-400">|</span> mudança registrada
            </p>
            {chartData.length === 0 ? (
              <p className="text-sm text-primary-foreground/40">Sem dados no período.</p>
            ) : (
              <div className="h-72" role="img" aria-label="Cliques e impressões do Google por dia, com as mudanças marcadas">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 10, right: 8, bottom: 0, left: -8 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="date" tickFormatter={shortBr} tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }} minTickGap={24} />
                    <YAxis yAxisId="c" allowDecimals={false} tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }} width={40} />
                    <YAxis yAxisId="i" orientation="right" allowDecimals={false} tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} width={44} />
                    <Tooltip
                      contentStyle={{ background: '#0f1a2b', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, fontSize: 12 }}
                      labelFormatter={(l: string, p) => {
                        const ch = (p?.[0]?.payload as { mudancas?: string[] } | undefined)?.mudancas;
                        return ch ? `${br(l)} — ${ch.join(' · ')}` : br(l);
                      }}
                      formatter={(v: number, name: string) => [nf.format(v), name === 'clicks' ? 'Cliques' : 'Impressões']}
                    />
                    {marks.map((m) => (
                      <ReferenceLine key={m.date} x={m.date} yAxisId="c" stroke="#fb923c" strokeDasharray="4 3" />
                    ))}
                    <Line yAxisId="i" type="linear" dataKey="impressions" stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} dot={false} />
                    <Line yAxisId="c" type="linear" dataKey="clicks" stroke="#22d3ee" strokeWidth={2} dot={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Table title="Buscas que mostram o site" sub="O que as pessoas digitaram no Google quando o site apareceu."
              rows={data.topQueries} keyLabel="Busca" keyOf={(r) => String(r.query)} />
            <Table title="Quase na primeira posição" sub="Buscas na posição 4 a 20 com impressões: um conteúdo melhor ou um link interno pode subir estas."
              rows={data.opportunities} keyLabel="Busca" keyOf={(r) => String(r.query)} />
          </div>
          <Table title="Páginas que mais aparecem" rows={data.topPages} keyLabel="Página"
            keyOf={(r) => pathOf(String(r.page))} link={(r) => String(r.page)} />
        </>
      )}

      <ChangesPanel changes={changes} reload={loadChanges} />
    </div>
  );
};

export default GoogleTab;
