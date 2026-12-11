import { ArrowRight, Wrench } from 'lucide-react';
import { orizUrl } from '@/lib/site';

export interface ToolLinkProps {
  /** oriz.in app folder, for example `dev-tools` or `documents`. */
  readonly app: string;
  /** Tool slug inside the app, for example `json` or `pdf-merge`. */
  readonly tool: string;
  /** Link text. Defaults to "Open the free <tool> tool on your device". */
  readonly label?: string;
}

/** Default link text from the tool slug: `http-status` becomes `http status`. */
export function toolLabel(tool: string): string {
  return `Open the free ${tool.replace(/-/g, ' ')} tool on your device`;
}

/** A link card to a free tool on oriz.in. Tool URLs follow oriz.in/<app>/<tool>/. */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  return (
    <a
      href={orizUrl(`/${app}/${tool}/`)}
      className="tool-link flex items-center gap-3 rounded-xl border bg-card px-4 py-3 font-medium no-underline transition-colors duration-150 hover:bg-accent motion-reduce:transition-none"
    >
      <Wrench className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="flex-1">{label ?? toolLabel(tool)}</span>
      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
