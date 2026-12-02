import { Toc as ArkToc } from "@ark-ui/react/toc";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { NativeSelect } from "../native-select";

export interface TocItem {
  /** The id of the heading this entry points to. */
  value: string;
  label: string;
  /** Heading level: 2 for h2, 3 for h3 ... Deeper levels are indented. */
  depth: number;
}

export type TocVariant = "line" | "plain" | "numbered" | "dots" | "pill";

const linkBase =
  "block rounded-sm py-1 text-muted-foreground text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[active]:font-medium data-[active]:text-foreground";

/**
 * "On this page" navigation. Pass `items` (heading ids, labels and depths) and `scrollEl`, a function
 * returning the scrolling element that holds the headings (omit it to track the window). The link of the
 * heading in view is marked current. The page needs matching headings with those ids.
 *
 * `variant`:
 * - `line` (default): a rail with a bar that slides to the current heading.
 * - `plain`: just links; the current one is bold.
 * - `numbered`: links with 1, 1.1, 2 ... numbers.
 * - `dots`: a dot per heading, filled for the current one.
 * - `pill`: the current heading gets a tinted background.
 */
export function TableOfContents({
  items,
  title = "On this page",
  scrollEl,
  variant = "line",
  className,
  navClassName,
  ...props
}: Omit<ComponentProps<typeof ArkToc.Root>, "items" | "children"> & {
  items: TocItem[];
  title?: ReactNode;
  scrollEl?: () => HTMLElement | null;
  variant?: TocVariant;
  navClassName?: string;
}) {
  // 1, 1.1, 2 ... numbers for the numbered variant.
  const numbers: string[] = [];
  let top = 0;
  let sub = 0;
  for (const item of items) {
    if (item.depth <= 2) {
      top += 1;
      sub = 0;
      numbers.push(String(top));
    } else {
      sub += 1;
      numbers.push(`${top}.${sub}`);
    }
  }
  return (
    <ArkToc.Root
      className={cn("contents", className)}
      items={items}
      scrollEl={scrollEl}
      {...props}
    >
      <ArkToc.Nav
        aria-label={typeof title === "string" ? title : "Table of contents"}
        className={cn(
          "flex w-full shrink-0 flex-col gap-2 self-start md:w-52",
          navClassName,
        )}
        data-slot="toc"
        data-variant={variant}
      >
        <ArkToc.Title className="px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
          {title}
        </ArkToc.Title>
        <ArkToc.List
          className={cn(
            "relative flex list-none flex-col",
            variant === "line" && "border-s",
          )}
        >
          {variant === "line" && (
            <ArkToc.Indicator className="absolute start-[-1px] top-(--top) h-(--height) w-0.5 rounded-full bg-primary transition-[top,height] duration-200 motion-reduce:transition-none" />
          )}
          {items.map((item, index) => (
            <ArkToc.Item
              item={item}
              key={item.value}
              style={{
                paddingInlineStart: `${Math.max(0, item.depth - 2) * 0.75}rem`,
              }}
            >
              <ArkToc.Link
                className={cn(
                  linkBase,
                  variant === "pill"
                    ? "rounded-md px-3 data-[active]:bg-accent"
                    : "px-3",
                  variant === "dots" &&
                    "flex items-center gap-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-border before:transition-colors data-[active]:before:bg-primary",
                )}
                href={`#${item.value}`}
              >
                {variant === "numbered" && (
                  <span className="me-2 inline-block min-w-6 text-muted-foreground tabular-nums">
                    {numbers[index]}
                  </span>
                )}
                {item.label}
              </ArkToc.Link>
            </ArkToc.Item>
          ))}
        </ArkToc.List>
      </ArkToc.Nav>
    </ArkToc.Root>
  );
}

/**
 * A compact "jump to" select for small screens. It lists the same `items` and sets the URL hash,
 * which scrolls to the heading. Use it where a side nav does not fit.
 */
export function TocSelect({
  items,
  label = "Jump to section",
  className,
}: {
  items: TocItem[];
  label?: string;
  className?: string;
}) {
  return (
    <NativeSelect
      aria-label={label}
      className={className}
      defaultValue=""
      onChange={(e) => {
        if (e.target.value) {
          window.location.hash = e.target.value;
        }
      }}
    >
      <option disabled value="">
        {label}
      </option>
      {items.map((item) => (
        <option key={item.value} value={item.value}>
          {`${"  ".repeat(Math.max(0, item.depth - 2))}${item.label}`}
        </option>
      ))}
    </NativeSelect>
  );
}

/** The scrolling content area to put the headings in when the page scrolls inside a box. */
export const TocContent = ArkToc.Content;
