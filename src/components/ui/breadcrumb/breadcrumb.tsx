import { ark } from "@ark-ui/react/factory";
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

/** `<nav aria-label="breadcrumb">`. Put a `BreadcrumbList` inside. */
export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      className={cn(
        "wrap-break-word flex flex-wrap items-center gap-1.5 text-muted-foreground text-sm sm:gap-2.5",
        className,
      )}
      data-slot="breadcrumb-list"
      {...props}
    />
  );
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      className={cn("inline-flex items-center gap-1.5", className)}
      data-slot="breadcrumb-item"
      {...props}
    />
  );
}

/** A link in the trail. Use `asChild` to render your router's `Link`. */
export function BreadcrumbLink({
  className,
  ...props
}: ComponentProps<typeof ark.a>) {
  return (
    <ark.a
      className={cn(
        "cursor-pointer transition-colors hover:text-foreground",
        className,
      )}
      data-slot="breadcrumb-link"
      {...props}
    />
  );
}

/** The current page: not a link, announced as `aria-current="page"`. */
export function BreadcrumbPage({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      data-slot="breadcrumb-page"
      {...props}
    />
  );
}

/** Divider between items; defaults to a chevron that mirrors in RTL. */
export function BreadcrumbSeparator({
  children,
  className,
  ...props
}: ComponentProps<"li">) {
  return (
    <li
      aria-hidden="true"
      className={cn("opacity-80 [&>svg]:size-4", className)}
      data-slot="breadcrumb-separator"
      role="presentation"
      {...props}
    >
      {children ?? <ChevronRightIcon className={mirrorInRtl} />}
    </li>
  );
}

/** "…" for collapsed items. Wrap it in a `DropdownMenuTrigger asChild` button to reveal them. */
export function BreadcrumbEllipsis({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-6 items-center justify-center", className)}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
}
