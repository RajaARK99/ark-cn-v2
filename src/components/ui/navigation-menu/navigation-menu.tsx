import { NavigationMenu as ArkNavigationMenu } from "@ark-ui/react/navigation-menu";
import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Site navigation with dropdown panels. Panels share one animated viewport that resizes
 * as you move between triggers. Items with a `NavigationMenuTrigger` open a panel;
 * items with just a `NavigationMenuLink` are plain links.
 */
export function NavigationMenu({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Root>) {
  return (
    <ArkNavigationMenu.Root
      className={cn(
        "relative z-10 flex max-w-max flex-1 items-center",
        className,
      )}
      data-slot="navigation-menu"
      {...props}
    >
      {children}
      <ArkNavigationMenu.ViewportPositioner
        className="absolute start-0 top-full z-50"
        data-slot="navigation-menu-positioner"
      >
        <ArkNavigationMenu.Viewport
          // Ark measures --viewport-x from the root's left edge (a physical offset), so left-0 is intended here.
          className="absolute top-2 left-0 h-(--viewport-height) w-(--viewport-width) translate-x-(--viewport-x) origin-top overflow-hidden rounded-lg border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 transition-[width,height] duration-200 data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in"
          data-slot="navigation-menu-viewport"
        />
      </ArkNavigationMenu.ViewportPositioner>
    </ArkNavigationMenu.Root>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.List>) {
  return (
    <ArkNavigationMenu.List
      className={cn("flex flex-1 list-none items-center gap-1", className)}
      data-slot="navigation-menu-list"
      {...props}
    />
  );
}

export function NavigationMenuItem({
  className,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Item>) {
  return (
    <ArkNavigationMenu.Item
      className={cn("relative", className)}
      data-slot="navigation-menu-item"
      {...props}
    />
  );
}

const triggerClass =
  "group inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-md px-3 font-medium text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64 data-[state=open]:bg-accent/60 sm:h-8";

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Trigger>) {
  return (
    <ArkNavigationMenu.Trigger
      className={cn(triggerClass, className)}
      data-slot="navigation-menu-trigger"
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="size-3.5 opacity-72 transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </ArkNavigationMenu.Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Content>) {
  return (
    <ArkNavigationMenu.Content
      className={cn("w-full p-2 sm:w-max", className)}
      data-slot="navigation-menu-content"
      {...props}
    />
  );
}

/** A link. Inside `NavigationMenuContent` use `NavigationMenuLink` with a title/description; at the top level it looks like a trigger. */
export function NavigationMenuLink({
  className,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Link>) {
  return (
    <ArkNavigationMenu.Link
      className={cn(
        "cursor-pointer rounded-md outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring data-current:bg-accent/60",
        className,
      )}
      data-slot="navigation-menu-link"
      {...props}
    />
  );
}

/** Top-level link styled like a trigger. */
export function NavigationMenuTopLink({
  className,
  ...props
}: ComponentProps<typeof ArkNavigationMenu.Link>) {
  return (
    <NavigationMenuLink
      className={cn(triggerClass, className)}
      data-slot="navigation-menu-top-link"
      {...props}
    />
  );
}
