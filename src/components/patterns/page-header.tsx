import { Container } from '@/components/layout/container';

export interface PageHeaderProps {
  /** Exactly ONE h1 per page (ARCHITECTURE.md §6.11). This renders it. */
  title: string;
  description?: string;
  overline?: string;
  children?: React.ReactNode;
}

/** Standard page title block. Used by every route except the homepage. */
export function PageHeader({ title, description, overline, children }: PageHeaderProps) {
  return (
    <div className="border-border bg-surface-subtle border-b">
      <Container>
        <div className="flex flex-col gap-4 py-14 md:py-20">
          {overline ? (
            <p className="text-label text-accent tracking-wider uppercase">{overline}</p>
          ) : null}
          <h1 className="text-display-sm text-fg">{title}</h1>
          {description ? <p className="measure text-body-lg text-fg-muted">{description}</p> : null}
          {children}
        </div>
      </Container>
    </div>
  );
}
