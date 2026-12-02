import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useRef } from "react";
import {
  TableOfContents,
  type TocItem,
  TocSelect,
  type TocVariant,
} from "@/components/ui/toc";

export const Route = createFileRoute("/docs/toc")({
  component: TocDocs,
});

const filler =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

function Example({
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

const flat: TocItem[] = [
  { depth: 2, label: "Introduction", value: "d-intro" },
  { depth: 2, label: "Installation", value: "d-install" },
  { depth: 2, label: "Usage", value: "d-usage" },
  { depth: 2, label: "Conclusion", value: "d-end" },
];

const nested: TocItem[] = [
  { depth: 2, label: "Getting started", value: "n-start" },
  { depth: 3, label: "Requirements", value: "n-req" },
  { depth: 3, label: "Install", value: "n-install" },
  { depth: 2, label: "Guides", value: "n-guides" },
  { depth: 3, label: "Theming", value: "n-theming" },
  { depth: 4, label: "Dark mode", value: "n-dark" },
  { depth: 2, label: "Reference", value: "n-ref" },
];

/** A scrolling box with headings for the given items, and the nav beside it. */
function Demo({
  items,
  variant,
  prefix,
  title,
  height = "h-64",
}: {
  items: TocItem[];
  variant?: TocVariant;
  prefix?: string;
  title?: string;
  height?: string;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  // Give every demo its own ids so several can sit on one page.
  const scoped = items.map((i) => ({
    ...i,
    value: prefix ? `${prefix}-${i.value}` : i.value,
  }));
  return (
    <div className="flex gap-8">
      <div
        className={`${height} min-w-0 flex-1 overflow-y-auto rounded-lg border p-4`}
        ref={box}
      >
        {scoped.map((item) => {
          const Heading = (["h2", "h2", "h3", "h4", "h5"] as const)[
            Math.min(item.depth, 4)
          ] as "h2";
          return (
            <section className="mb-8" key={item.value}>
              <Heading
                className="mb-2 scroll-mt-4 font-semibold"
                id={item.value}
              >
                {item.label}
              </Heading>
              <p className="text-muted-foreground text-sm leading-7">
                {filler}
              </p>
              <p className="mt-3 text-muted-foreground text-sm leading-7">
                {filler}
              </p>
            </section>
          );
        })}
      </div>
      <TableOfContents
        items={scoped}
        scrollEl={() => box.current}
        title={title}
        variant={variant}
      />
    </div>
  );
}

/** Items for this page's own table of contents (tracks the page scroll). */
const pageItems: TocItem[] = [
  { depth: 2, label: "Line (default)", value: "line" },
  { depth: 2, label: "Plain", value: "plain" },
  { depth: 2, label: "Numbered", value: "numbered" },
  { depth: 2, label: "Dots", value: "dots" },
  { depth: 2, label: "Pill", value: "pill" },
  { depth: 2, label: "Nested headings", value: "nested" },
  { depth: 2, label: "Custom title", value: "title" },
  { depth: 2, label: "Mobile select", value: "mobile" },
  { depth: 2, label: "Many entries", value: "many" },
];

const many: TocItem[] = Array.from({ length: 12 }, (_, i) => ({
  depth: i % 4 === 0 ? 2 : 3,
  label: `Section ${i + 1}`,
  value: `m-${i + 1}`,
}));

function TocDocs() {
  return (
    <main className="mx-auto flex max-w-6xl gap-10 px-6 py-10">
      <div className="min-w-0 flex-1">
        <h1 className="text-3xl font-semibold">Table of contents</h1>
        <p className="mt-2 text-muted-foreground">
          "On this page" navigation. The heading in view is marked current. The
          panel on the right of <em>this</em> page is a live example that tracks
          the page scroll (no <code>scrollEl</code> needed).
        </p>

        <Example
          id="line"
          note="A rail with a bar that slides to the current heading. Scroll the box."
          title="Line (default)"
        >
          <Demo items={flat} prefix="a" />
        </Example>
        <Example
          id="plain"
          note='variant="plain": only the current link changes.'
          title="Plain"
        >
          <Demo items={flat} prefix="b" variant="plain" />
        </Example>
        <Example
          id="numbered"
          note='variant="numbered": 1, 1.1, 2 ... numbering.'
          title="Numbered"
        >
          <Demo items={nested} prefix="c" variant="numbered" />
        </Example>
        <Example
          id="dots"
          note='variant="dots": a dot per heading.'
          title="Dots"
        >
          <Demo items={flat} prefix="d" variant="dots" />
        </Example>
        <Example
          id="pill"
          note='variant="pill": the current heading is tinted.'
          title="Pill"
        >
          <Demo items={flat} prefix="e" variant="pill" />
        </Example>
        <Example
          id="nested"
          note="depth 3 and 4 headings are indented under their parents."
          title="Nested headings"
        >
          <Demo height="h-72" items={nested} prefix="f" />
        </Example>
        <Example
          id="title"
          note="title changes the heading above the list (it is also the nav landmark name)."
          title="Custom title"
        >
          <Demo items={flat} prefix="g" title="In this guide" />
        </Example>
        <Example
          id="mobile"
          note="TocSelect is a compact jump-to menu for small screens; it sets the URL hash."
          title="Mobile select"
        >
          <div className="max-w-xs">
            <TocSelect items={pageItems} />
          </div>
        </Example>
        <Example
          id="many"
          note="A long list; the bar follows the current entry."
          title="Many entries"
        >
          <Demo height="h-72" items={many} prefix="h" variant="dots" />
        </Example>
      </div>
      <div className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-20">
          <TableOfContents items={pageItems} title="On this page" />
        </div>
      </div>
    </main>
  );
}
