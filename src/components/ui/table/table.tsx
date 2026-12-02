import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Scrolls sideways on narrow screens. Give it a `TableCaption` or an `aria-label`. */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div
      className="relative w-full overflow-x-auto rounded-lg border"
      data-slot="table-container"
    >
      <table
        className={cn("w-full caption-bottom text-sm", className)}
        data-slot="table"
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      className={cn("bg-muted/50 [&_tr]:border-b", className)}
      data-slot="table-header"
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      className={cn("[&_tr:last-child]:border-0", className)}
      data-slot="table-body"
      {...props}
    />
  );
}

export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return (
    <tfoot
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className,
      )}
      data-slot="table-footer"
      {...props}
    />
  );
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      className={cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
      data-slot="table-row"
      {...props}
    />
  );
}

export type SortDirection = "ascending" | "descending";

/**
 * Column header. Pass `onSort` to make it a sort button; `sort` is the column's current
 * direction (or undefined when unsorted) and is announced through `aria-sort`.
 */
export function TableHead({
  className,
  children,
  sort,
  onSort,
  ...props
}: ComponentProps<"th"> & {
  sort?: SortDirection;
  onSort?: () => void;
}) {
  const Icon =
    sort === "ascending"
      ? ArrowUpIcon
      : sort === "descending"
        ? ArrowDownIcon
        : ArrowUpDownIcon;
  return (
    <th
      aria-sort={onSort ? (sort ?? "none") : undefined}
      className={cn(
        "h-10 whitespace-nowrap px-3 text-start align-middle font-medium text-muted-foreground",
        className,
      )}
      data-slot="table-head"
      scope="col"
      {...props}
    >
      {onSort ? (
        <button
          className="-mx-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onSort}
          type="button"
        >
          {children}
          <Icon
            aria-hidden="true"
            className={cn("size-3.5", !sort && "opacity-50")}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={cn("p-3 align-middle", className)}
      data-slot="table-cell"
      {...props}
    />
  );
}

export function TableCaption({
  className,
  ...props
}: ComponentProps<"caption">) {
  return (
    <caption
      className={cn("my-3 text-muted-foreground text-sm", className)}
      data-slot="table-caption"
      {...props}
    />
  );
}
