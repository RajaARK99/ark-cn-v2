import type { ReactNode } from "react";

/**
 * One titled demo on a docs page. `id` becomes the anchor (and the sidebar / search entry,
 * see `bun run docs:nav`), `note` is a one-line explanation under the heading.
 */
export function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10 scroll-mt-20">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}
