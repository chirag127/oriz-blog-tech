import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

const STYLES = {
  info: { Icon: Info, className: 'border-sky-500/40 bg-sky-500/5', label: 'Note' },
  note: { Icon: Info, className: 'border-sky-500/40 bg-sky-500/5', label: 'Note' },
  tip: { Icon: Lightbulb, className: 'border-emerald-500/40 bg-emerald-500/5', label: 'Tip' },
  warning: { Icon: TriangleAlert, className: 'border-amber-500/50 bg-amber-500/10', label: 'Warning' },
} as const;

export interface CalloutProps {
  readonly type?: keyof typeof STYLES;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[type] ?? STYLES.info;
  const { Icon } = style;
  return (
    <aside role="note" data-callout={type} className={`callout rounded-xl border p-4 ${style.className}`}>
      <p className="flex items-center gap-2 font-semibold">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {title ?? style.label}
      </p>
      <div className="callout-body mt-2">{children}</div>
    </aside>
  );
}

/** Opening box on YMYL scam posts: general information, report on 1930 first. */
export function NotAdvice() {
  return (
    <Callout type="warning" title="General information, not legal or financial advice">
      <p>
        If money has just left your account, call the cyber fraud helpline <strong>1930</strong> now, or
        report at{' '}
        <a href="https://cybercrime.gov.in/" rel="noopener noreferrer">
          cybercrime.gov.in
        </a>
        . Then call your bank. Rules change, so check the official sources listed at the end of this guide.
      </p>
    </Callout>
  );
}
