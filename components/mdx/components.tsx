// The component map every post compiles against. Server components except Chart and Mermaid.
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { internalHref } from '@/lib/listing';
import { Callout, NotAdvice } from './Callout';
import { Chart } from './Chart';
import { Mermaid } from './Mermaid';
import { Term } from './Term';
import { ToolLink } from './ToolLink';

export function mdxComponents(slugs: ReadonlySet<string>): MDXComponents {
  return {
    Callout,
    Chart,
    Mermaid,
    NotAdvice,
    Term,
    ToolLink,
    a: ({ href = '', children, ...rest }: ComponentProps<'a'>) => {
      const internal = internalHref(href, slugs);
      if (internal) return <Link href={internal}>{children}</Link>;
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...rest} {...(external ? { rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      );
    },
    table: (props: ComponentProps<'table'>) => (
      // Wide tables scroll sideways; tabIndex lets keyboard users scroll them (axe scrollable-region-focusable).
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable
      <section className="table-wrap" aria-label="Table, scrolls sideways" tabIndex={0}>
        <table {...props} />
      </section>
    ),
  };
}
