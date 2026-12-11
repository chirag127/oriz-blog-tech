import { join } from 'node:path';
import { compile } from '@mdx-js/mdx';
import { describe, expect, it } from 'vitest';
import { resolveChart } from '@/components/mdx/chart-types';
import { toolLabel } from '@/components/mdx/ToolLink';
import { GLOSSARY } from '@/lib/glossary';
import {
  inCategory,
  internalHref,
  PAGE_SIZE,
  pageCount,
  pageSlice,
  pillarContext,
  relatedPosts,
} from '@/lib/listing';
import { escapeCurrencyDollars, mdxOptions } from '@/lib/mdx-config';
import { type Post, readingMinutes, readPosts, splitFrontmatter } from '@/lib/posts';
import { type FaqEntry, slugify, type TocItem } from '@/lib/remark';
import { buildRoutes, findRoute, routePath, routeSegments } from '@/lib/routes';
import { CATEGORIES, findCategory, findSubcategory } from '@/lib/taxonomy';

function makePost(overrides: Partial<Post['frontmatter']> & { slug: string }): Post {
  return {
    file: `content/${overrides.category ?? 'developer-and-web'}/${overrides.subcategory ?? 'apis-and-data-formats'}/${overrides.slug}.mdx`,
    body: 'Sample post body with enough words to count.',
    frontmatter: {
      title: 'Sample Tech Guide Title Here',
      description:
        'A sample description that is long enough to satisfy the fifty character minimum length check.',
      hub: 'tech',
      category: 'developer-and-web',
      subcategory: 'apis-and-data-formats',
      tags: ['api'],
      type: 'supporting',
      tldr: 'A short plain summary of the post that is at least forty characters long.',
      author: 'Chirag Singhal',
      published: '2026-12-11',
      updated: '2026-12-11',
      sources: ['https://example.gov.in/rule'],
      ymyl: false,
      sensitive: false,
      lastChecked: '2026-12-11',
      ...overrides,
    },
  };
}

describe('taxonomy', () => {
  it('has 8 categories and 56 subcategories with unique slugs', () => {
    expect(CATEGORIES).toHaveLength(8);
    const totalSubs = CATEGORIES.reduce((sum, c) => sum + c.subcategories.length, 0);
    expect(totalSubs).toBe(56);
    const subSlugs = CATEGORIES.flatMap((c) => c.subcategories.map((s) => `${c.slug}/${s.slug}`));
    expect(new Set(subSlugs).size).toBe(56);
    expect(new Set(CATEGORIES.map((c) => c.slug)).size).toBe(8);
    expect(findCategory('scams-and-fraud')?.title).toBe('Scams and fraud');
    expect(findSubcategory('computers-and-home-tech', 'routers-and-broadband')?.title).toBe(
      'Routers and broadband',
    );
  });
});

describe('content validation', () => {
  it('validates every post in content/ with zero errors', () => {
    const { posts, errors } = readPosts(join(process.cwd(), 'content'));
    expect(errors).toEqual([]);
    expect(posts.length).toBeGreaterThanOrEqual(60);
  });

  it('rejects missing frontmatter', () => {
    expect(() => splitFrontmatter('# No frontmatter')).toThrow(/frontmatter/);
  });

  it('computes reading time of at least 1 minute', () => {
    expect(readingMinutes('short')).toBe(1);
    expect(readingMinutes('word '.repeat(660))).toBe(3);
  });
});

describe('chart and tool helpers', () => {
  it('resolves simple label/value chart specs and full specs', () => {
    const simple = resolveChart({
      type: 'bar',
      unit: 'GB',
      data: [{ label: 'Photos', value: 160 }],
    });
    expect(simple.xKey).toBe('label');
    expect(simple.series).toEqual([{ key: 'value', label: 'GB' }]);

    const full = resolveChart({
      type: 'line',
      xKey: 'year',
      series: [{ key: 'cost', label: 'Cost' }],
      data: [{ year: '2026', cost: 100 }],
    });
    expect(full.type).toBe('line');
    expect(full.xKey).toBe('year');
    expect(full.series).toEqual([{ key: 'cost', label: 'Cost' }]);
  });

  it('builds a plain default label for ToolLink without an explicit label', () => {
    expect(toolLabel('http-status')).toBe('Open the free http status tool on your device');
  });
});

describe('listing, pagination, pillar and internal links', () => {
  it('paginates lists cleanly', () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    expect(pageCount(0)).toBe(1);
    expect(pageCount(25, PAGE_SIZE)).toBe(3);
    expect(pageSlice(items, 1, PAGE_SIZE)).toHaveLength(12);
    expect(pageSlice(items, 3, PAGE_SIZE)).toEqual([25]);
  });

  it('scores related posts by subcategory, category and shared tags', () => {
    const base = makePost({
      slug: 'a',
      category: 'scams-and-fraud',
      subcategory: 'upi-and-payment-fraud',
      tags: ['upi', '1930'],
    });
    const sameSub = makePost({
      slug: 'b',
      category: 'scams-and-fraud',
      subcategory: 'upi-and-payment-fraud',
      tags: ['other'],
    });
    const sameCatTag = makePost({
      slug: 'c',
      category: 'scams-and-fraud',
      subcategory: 'sim-swap-and-otp',
      tags: ['upi'],
    });
    const otherCatTag = makePost({
      slug: 'd',
      category: 'privacy-and-security',
      subcategory: 'passwords-and-passkeys',
      tags: ['1930'],
    });
    const unrelated = makePost({
      slug: 'e',
      category: 'developer-and-web',
      subcategory: 'git-and-github',
      tags: ['git'],
    });
    const picks = relatedPosts(base, [base, unrelated, otherCatTag, sameCatTag, sameSub]);
    expect(picks.map((p) => p.frontmatter.slug)).toEqual(['b', 'c', 'd']);
  });

  it('connects pillars and supporting posts in a category', () => {
    const pillar = makePost({
      slug: 'pillar-scams',
      type: 'pillar',
      category: 'scams-and-fraud',
      subcategory: 'reporting-and-recovery',
    });
    const s1 = makePost({
      slug: 'sub-1',
      type: 'supporting',
      category: 'scams-and-fraud',
      subcategory: 'upi-and-payment-fraud',
    });
    expect(pillarContext(pillar, [pillar, s1]).supporting.map((p) => p.frontmatter.slug)).toEqual(['sub-1']);
    expect(pillarContext(s1, [pillar, s1]).pillar?.frontmatter.slug).toBe('pillar-scams');
  });

  it('maps tech /blog/<slug>/ links to hub paths and leaves external or other-hub links alone', () => {
    const slugs = new Set(['sim-swap-fraud-india', 'ipv4-subnetting-guide']);
    expect(internalHref('/blog/sim-swap-fraud-india/', slugs)).toBe('/sim-swap-fraud-india/');
    expect(internalHref('/blog/sim-swap-fraud-india/#faq', slugs)).toBe('/sim-swap-fraud-india/#faq');
    expect(internalHref('/blog/tech/scams-and-fraud/', slugs)).toBe('/scams-and-fraud/');
    expect(internalHref('/blog/other-hub-post/', slugs)).toBeNull();
    expect(internalHref('https://oriz.in/dev-tools/json/', slugs)).toBeNull();
  });
});

describe('routes', () => {
  it('builds home, category, populated subcategory, paginated and flat post routes', () => {
    const posts = Array.from({ length: 13 }, (_, i) =>
      makePost({
        slug: `post-${i + 1}`,
        category: 'developer-and-web',
        subcategory: 'apis-and-data-formats',
      }),
    );
    const routes = buildRoutes(posts);
    expect(findRoute(routes, [])?.kind).toBe('home');
    expect(findRoute(routes, ['page', '2'])?.kind).toBe('home');
    expect(findRoute(routes, ['developer-and-web'])?.kind).toBe('category');
    expect(findRoute(routes, ['developer-and-web', 'page', '2'])?.kind).toBe('category');
    expect(findRoute(routes, ['developer-and-web', 'apis-and-data-formats'])?.kind).toBe('subcategory');
    expect(findRoute(routes, ['developer-and-web', 'git-and-github'])).toBeUndefined();
    expect(findRoute(routes, ['post-1'])?.kind).toBe('post');
    expect(routePath({ kind: 'post', slug: 'post-1' })).toBe('/post-1/');
    expect(
      routeSegments({
        kind: 'subcategory',
        category: 'developer-and-web',
        subcategory: 'apis-and-data-formats',
        page: 2,
        pages: 2,
      }),
    ).toEqual(['developer-and-web', 'apis-and-data-formats', 'page', '2']);
    expect(inCategory(posts, 'developer-and-web')).toHaveLength(13);
  });
});

describe('remark and rehype plugins (TOC, FAQ, glossary, mermaid, math)', () => {
  it('extracts TOC and FAQ, wraps first glossary use, compiles mermaid and KaTeX math', async () => {
    const mdx = [
      '## 1. Overview',
      '',
      'Use UPI with care. A second UPI mention is not wrapped again. Quorum $q > N/2$.',
      '',
      '### Closed loop',
      '',
      'Block math:',
      '',
      '$$',
      '1 - 0.99^{100}',
      '$$',
      '',
      '```mermaid',
      'flowchart LR',
      '  A --> B',
      '```',
      '',
      '## 2. Frequently asked questions',
      '',
      '### Does UPI work everywhere?',
      'It works across Indian banks linked to NPCI.',
    ].join('\n');
    const toc: TocItem[] = [];
    const faq: FaqEntry[] = [];
    const compiled = String(await compile(mdx, mdxOptions({ toc, faq })));
    expect(slugify('1. Overview')).toBe('1-overview');
    expect(toc).toEqual([
      { id: '1-overview', title: '1. Overview', depth: 2 },
      { id: 'closed-loop', title: 'Closed loop', depth: 3 },
      { id: '2-frequently-asked-questions', title: '2. Frequently asked questions', depth: 2 },
    ]);
    expect(faq).toEqual([
      { question: 'Does UPI work everywhere?', answer: 'It works across Indian banks linked to NPCI.' },
    ]);
    expect(compiled).toContain('Mermaid');
    expect(compiled).toContain('katex');
    const upiTerms = compiled.match(/id:\s*["']upi["']/g) ?? [];
    expect(upiTerms).toHaveLength(1);
    expect(GLOSSARY.length).toBeGreaterThan(20);
  });
});

describe('FAQ heading detection', () => {
  it('treats a "Common questions" section as the FAQ', async () => {
    const mdx = [
      '## 12. Common questions',
      '',
      '### Is Base64 encryption?',
      'No. Anyone can decode it.',
    ].join('\n');
    const toc: TocItem[] = [];
    const faq: FaqEntry[] = [];
    await compile(mdx, mdxOptions({ toc, faq }));
    expect(faq).toEqual([{ question: 'Is Base64 encryption?', answer: 'No. Anyone can decode it.' }]);
  });
});

describe('FAQ with bold questions', () => {
  it('reads **Question?** paragraphs in a Common questions section as FAQ entries', async () => {
    const mdx = [
      '## Common questions',
      '',
      '**Does an eSIM make me safer?**',
      'It removes the risk of card theft.',
      '',
      '**Can someone port my number?**',
      'Not within 7 days of a swap.',
      '',
      'More detail on porting.',
      '',
      '## Sources',
      '',
      '**Not a question**',
      'Plain text.',
    ].join('\n');
    const toc: TocItem[] = [];
    const faq: FaqEntry[] = [];
    await compile(mdx, mdxOptions({ toc, faq }));
    expect(faq).toEqual([
      { question: 'Does an eSIM make me safer?', answer: 'It removes the risk of card theft.' },
      {
        question: 'Can someone port my number?',
        answer: 'Not within 7 days of a swap. More detail on porting.',
      },
    ]);
  });
});

describe('currency dollars are not math', () => {
  it('escapes prose-like $...$ pairs and keeps real inline math', () => {
    const line =
      '| Regulation E: $50 if reported within 2 business days, up to $500 within 60 days | FTC: more than $12.5 billion |';
    expect(escapeCurrencyDollars(line)).toBe(
      '| Regulation E: \\$50 if reported within 2 business days, up to \\$500 within 60 days | FTC: more than \\$12.5 billion |',
    );
    const bold = '**At $0.17/kWh average):** 18 kWh/month costs about **$3**.';
    expect(escapeCurrencyDollars(bold)).toBe(
      '**At \\$0.17/kWh average):** 18 kWh/month costs about **\\$3**.',
    );
    const math =
      'For $p = 0.01$ and $S = 100$, $1 - 0.99^{100} \\approx 63\\%$ and $\\text{lock hold time}$.';
    expect(escapeCurrencyDollars(math)).toBe(math);
    const code = 'Run `echo $HOME $PATH` then\n```sh\necho $1 costs $2 dollars\n```\n$$\nq > N/2\n$$';
    expect(escapeCurrencyDollars(code)).toBe(code);
  });
});
