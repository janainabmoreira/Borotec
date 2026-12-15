import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { STATIC_SEO, sectionSeoFallback, type SeoEntry } from '@/seo/routes';

// SEO das páginas centrais (home, /boroscopios, /termografia, /detector-de-gas,
// sobre, contato, blog...). O texto é editado em /admin → "Páginas (SEO)" e
// fica na tabela page_seo. Campo vazio no banco (ou tabela sem a linha) cai no
// texto padrão de STATIC_SEO, então o site nunca fica sem title/description.

export interface PageSeoRow {
  path: string;
  seo_title: string | null;
  seo_description: string | null;
  /** true = página desativada no admin (some do menu e mostra 404). */
  hidden?: boolean;
}

let cache: Record<string, PageSeoRow> | null = null;
let inFlight: Promise<Record<string, PageSeoRow>> | null = null;

export function fetchPageSeo(force = false): Promise<Record<string, PageSeoRow>> {
  if (cache && !force) return Promise.resolve(cache);
  if (inFlight && !force) return inFlight;
  if (!isSupabaseConfigured) return Promise.resolve({});
  inFlight = Promise.resolve(
    supabase.from('page_seo').select('path, seo_title, seo_description, hidden'),
  ).then(({ data, error }) => {
    inFlight = null;
    // Tabela ainda não criada ou erro de rede: usa os textos padrão.
    if (error || !data) return cache ?? {};
    cache = Object.fromEntries((data as PageSeoRow[]).map((r) => [r.path, r]));
    return cache;
  }, () => {
    inFlight = null;
    return cache ?? {};
  });
  return inFlight;
}

export function defaultPageSeo(path: string, sectionName?: string): SeoEntry {
  return STATIC_SEO[path] ?? sectionSeoFallback(sectionName ?? path.replace(/^\//, ''));
}

/** Páginas que podem ser desativadas em /admin → Páginas. */
export const TOGGLEABLE_PAGES = ['/aplicacoes'];

/** Caminhos desativados no admin. Enquanto carrega, nada é escondido. */
export function useHiddenPages(): Set<string> {
  const [rows, setRows] = useState<Record<string, PageSeoRow> | null>(cache);
  useEffect(() => {
    let cancelled = false;
    fetchPageSeo().then((r) => { if (!cancelled) setRows(r); });
    return () => { cancelled = true; };
  }, []);
  return new Set(Object.values(rows ?? {}).filter((r) => r.hidden).map((r) => r.path));
}

/** title/description finais da página: banco quando preenchido, senão o padrão. */
export function usePageSeo(path: string, sectionName?: string) {
  const [rows, setRows] = useState<Record<string, PageSeoRow> | null>(cache);

  useEffect(() => {
    let cancelled = false;
    fetchPageSeo().then((r) => { if (!cancelled) setRows(r); });
    return () => { cancelled = true; };
  }, []);

  const base = defaultPageSeo(path, sectionName);
  const row = rows?.[path];
  return {
    ...base,
    title: row?.seo_title?.trim() || base.title,
    description: row?.seo_description?.trim() || base.description,
    loading: rows === null && isSupabaseConfigured,
    hidden: !!row?.hidden,
  };
}
