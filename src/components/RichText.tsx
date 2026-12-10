import type React from 'react';
import { Link } from '@/components/Link';

// Texto vindo do admin (introdução de produto e de linha): parágrafos, "### "
// subtítulos, tabelas Markdown e links [texto](/endereço).

// ── Texto com links ──────────────────────────────────────────────────────────
// O texto de introdução vem do admin como texto puro; trechos no formato
// [texto](/endereço) viram link (interno via <Link>, externo em nova aba).

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// **negrito** é aceito dentro de qualquer trecho (o link continua funcionando
// dentro e fora do negrito).
const BOLD_RE = /\*\*([^*]+)\*\*/g;

const TextWithLinks = ({ text }: { text: string }) => {
  if (BOLD_RE.test(text)) {
    BOLD_RE.lastIndex = 0;
    const out: React.ReactNode[] = [];
    let last = 0;
    for (const m of text.matchAll(BOLD_RE)) {
      out.push(<LinksOnly key={`t${m.index}`} text={text.slice(last, m.index)} />);
      out.push(<strong key={`b${m.index}`} className="font-semibold text-primary-foreground"><LinksOnly text={m[1]} /></strong>);
      last = m.index! + m[0].length;
    }
    out.push(<LinksOnly key="end" text={text.slice(last)} />);
    return <>{out}</>;
  }
  return <LinksOnly text={text} />;
};

const LinksOnly = ({ text }: { text: string }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const [whole, label, href] = m;
    parts.push(text.slice(last, m.index));
    // Só é externo se tiver esquema (https:, mailto:…); "linha-t/x" sem "/"
    // é interno e o <Link> o torna absoluto.
    parts.push(/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href)
      ? <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">{label}</a>
      : <Link key={m.index} to={href} className="text-cyan hover:underline">{label}</Link>);
    last = m.index! + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
};

// ── Texto de introdução ──────────────────────────────────────────────────────
// Blocos separados por linha em branco. Um bloco cujas linhas começam com "|"
// é uma tabela Markdown (a linha "|---|" é ignorada); um bloco que começa com
// "### " é um subtítulo; o resto é parágrafo. Links funcionam em todos.

type IntroBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] };

const splitRow = (line: string) =>
  line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());

function parseIntro(text: string): IntroBlock[] {
  return text.replace(/\r\n/g, '\n').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map((block): IntroBlock => {
    const lines = block.split('\n');
    if (lines.every(l => l.trim().startsWith('|'))) {
      const rows = lines.filter(l => !/^\|?\s*:?-{2,}/.test(l.trim())).map(splitRow);
      return { kind: 'table', head: rows[0] ?? [], rows: rows.slice(1) };
    }
    if (block.startsWith('### ')) return { kind: 'h', text: block.slice(4) };
    return { kind: 'p', text: block };
  });
}

export const IntroText = ({ text }: { text: string }) => (
  <div className="space-y-4">
    {parseIntro(text).map((b, i) => {
      if (b.kind === 'h') {
        return <h3 key={i} className="font-heading font-bold text-base text-primary-foreground pt-2"><TextWithLinks text={b.text} /></h3>;
      }
      if (b.kind === 'p') {
        return (
          <p key={i} className="text-sm text-primary-foreground/60 leading-relaxed border-l-2 border-cyan pl-4">
            <TextWithLinks text={b.text} />
          </p>
        );
      }
      return (
        <div key={i} className="overflow-x-auto rounded-xl border border-primary-foreground/10">
          <table className="w-full text-sm font-body">
            <thead className="bg-primary-foreground/5">
              <tr>
                {b.head.map((c, ci) => (
                  <th key={ci} className="text-left font-semibold text-primary-foreground px-4 py-2.5 md:whitespace-nowrap"><TextWithLinks text={c} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-t border-primary-foreground/10">
                  {r.map((c, ci) => (
                    <td key={ci} className={`px-4 py-2.5 align-top ${ci === 0 ? 'font-semibold text-primary-foreground min-w-[7rem] md:whitespace-nowrap' : 'text-primary-foreground/70'}`}>
                      <TextWithLinks text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    })}
  </div>
);

// ── Perguntas frequentes ─────────────────────────────────────────────────────
// <details> deixa a resposta no HTML (o Google lê e o FAQPage confere com a
// página) e abre/fecha sem JavaScript.

export const FaqList = ({ faqs }: { faqs: { question: string; answer: string }[] }) => (
  <div className="space-y-3">
    {faqs.map(f => (
      <details key={f.question} className="group rounded-xl border border-primary-foreground/10 open:border-cyan/40 transition-colors">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-heading font-semibold text-sm text-primary-foreground">
          <span>{f.question}</span>
          <span className="text-cyan text-lg leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
        </summary>
        <p className="px-5 pb-4 font-body text-sm text-primary-foreground/60 leading-relaxed"><TextWithLinks text={f.answer} /></p>
      </details>
    ))}
  </div>
);
