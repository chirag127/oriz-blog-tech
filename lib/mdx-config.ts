// MDX compile options shared by the pages (lib/mdx.tsx) and the content check (scripts/build-content.ts).
import type { CompileOptions } from '@mdx-js/mdx';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { GLOSSARY } from './glossary.ts';
import { type FaqEntry, remarkCollect, remarkGlossary, type TocItem } from './remark.ts';

export interface Collected {
  readonly toc: TocItem[];
  readonly faq: FaqEntry[];
}

/** Components that posts may use. scripts/build-content.ts fails on any other capitalised tag. */
export const MDX_COMPONENTS: readonly string[] = [
  'Callout',
  'Chart',
  'NotAdvice',
  'ToolLink',
  'Mermaid',
  'Term',
];

export function mdxOptions(collected: Collected): CompileOptions {
  return {
    remarkPlugins: [
      remarkGfm,
      remarkMath,
      remarkMdxMermaid,
      [remarkCollect, collected],
      [remarkGlossary, { terms: GLOSSARY }],
    ] as NonNullable<CompileOptions['remarkPlugins']>,
    // KaTeX renders math to HTML at build time; only its CSS and fonts reach the browser.
    rehypePlugins: [[rehypeKatex, { output: 'htmlAndMathml', throwOnError: false }]] as NonNullable<
      CompileOptions['rehypePlugins']
    >,
  };
}

const PROSE = /[A-Za-z]{2,}\s+[A-Za-z]{2,}\s+[A-Za-z]{2,}/;

/** True when the text between two `$` signs reads like a sentence (currency), not like a formula. */
function looksLikeProse(content: string): boolean {
  if (content.includes('**') || content.includes('|')) return true;
  const bare = content.replace(/\{[^{}]*\}/g, ' ').replace(/\\[A-Za-z]+/g, ' ');
  return PROSE.test(bare);
}

function findClosingDollar(line: string, from: number): number {
  for (let j = from; j < line.length; j++) {
    if (line[j] === '\\') j += 1;
    else if (line[j] === '$') return j;
  }
  return -1;
}

function escapeLine(line: string): string {
  let out = '';
  let i = 0;
  while (i < line.length) {
    const ch = line[i] ?? '';
    if (ch === '\\') {
      out += line.slice(i, i + 2);
      i += 2;
    } else if (ch === '`') {
      const run = /^`+/.exec(line.slice(i))?.[0] ?? '`';
      const end = line.indexOf(run, i + run.length);
      const stop = end === -1 ? i + run.length : end + run.length;
      out += line.slice(i, stop);
      i = stop;
    } else if (ch === '$' && line[i + 1] === '$') {
      out += '$$';
      i += 2;
    } else if (ch === '$') {
      const close = findClosingDollar(line, i + 1);
      if (close !== -1 && !looksLikeProse(line.slice(i + 1, close))) {
        out += line.slice(i, close + 1);
        i = close + 1;
      } else {
        out += /\d/.test(line[i + 1] ?? '') ? '\\$' : '$';
        i += 1;
      }
    } else {
      out += ch;
      i += 1;
    }
  }
  return out;
}

/**
 * Some posts use `$` as a currency sign ("$50 if reported ..."). remark-math would read two of them on one line
 * as inline math. This escapes a `$` before a digit unless it opens a formula-like `$...$` pair. Code blocks,
 * inline code, `$$` blocks and JSX lines are left alone. The content files are not changed.
 */
export function escapeCurrencyDollars(source: string): string {
  let fence: string | null = null;
  let mathBlock = false;
  return source
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      const open = /^(`{3,}|~{3,})/.exec(trimmed)?.[1];
      if (fence) {
        if (open && trimmed.startsWith(fence)) fence = null;
        return line;
      }
      if (open) {
        fence = open;
        return line;
      }
      if (trimmed.startsWith('$$')) {
        const oneLine = trimmed.length >= 4 && trimmed.endsWith('$$');
        if (!oneLine) mathBlock = !mathBlock;
        return line;
      }
      if (mathBlock || trimmed.startsWith('<')) return line;
      return escapeLine(line);
    })
    .join('\n');
}
