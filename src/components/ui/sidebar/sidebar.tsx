import { ark } from "@ark-ui/react/factory";
import { cva, type VariantProps } from "class-variance-authority";
import { PanelLeftIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import { IconButton } from "../button/icon-button";
import { Input } from "../input";
import { Separator } from "../separator";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../sheet";
import { Skeleton } from "../skeleton";
import { SimpleTooltip } from "../tooltip";

const MOBILE_QUERY = "(max-width: 767px)";

interface SidebarState {
  open: boolean;
  setOpen: (open: boolean) => void;
  isMobile: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  /** Toggles the desktop sidebar, or the sheet on mobile. */
  toggle: () => void;
}

const SidebarContext = createContext<SidebarState | null>(null);

/** Sidebar state: `open`, `toggle()`, `isMobile`. Use inside `SidebarProvider`. */
export function useSidebar(): SidebarState {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return ctx;
}

/**
 * Owns the open state and lays the sidebar out beside `SidebarInset`.
 * Uncontrolled with `defaultOpen`, or controlled with `open` / `onOpenChange`.
 * Below 768px the sidebar becomes a sheet. Ctrl/Cmd+B toggles it.
 */
export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const open = openProp ?? internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const toggle = useCallback(() => {
    if (isMobile) {
      setMobileOpen((v) => !v);
    } else {
      setOpen(!open);
    }
  }, [isMobile, open, setOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "b" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const value = useMemo(
    () => ({ isMobile, mobileOpen, open, setMobileOpen, setOpen, toggle }),
    [isMobile, mobileOpen, open, setOpen, toggle],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        className={cn(
          "flex h-svh w-full bg-background has-data-[variant=inset]:bg-sidebar",
          className,
        )}
        data-slot="sidebar-wrapper"
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

/**
 * The panel. `collapsible="icon"` shrinks to an icon rail, `"offcanvas"` hides it completely,
 * `"none"` keeps it always open. `side` picks the edge (start/end follow RTL).
 */
export function Sidebar({
  side = "start",
  variant = "sidebar",
  collapsible = "icon",
  className,
  children,
  label = "Sidebar",
  ...props
}: Omit<ComponentProps<"aside">, "aria-label"> & {
  side?: "start" | "end";
  /**
   * `sidebar` (default): flush panel with a border. `floating`: a rounded, shadowed card with a gap
   * around it. `inset`: no border; the page (`SidebarInset`) floats as a rounded card beside it.
   */
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "icon" | "offcanvas" | "none";
  /** Accessible name; also the title of the mobile sheet. */
  label?: string;
}) {
  const { open, isMobile, mobileOpen, setMobileOpen } = useSidebar();

  if (isMobile && collapsible !== "none") {
    return (
      <Sheet onOpenChange={(d) => setMobileOpen(d.open)} open={mobileOpen}>
        <SheetContent
          className="w-72 max-w-[85vw] bg-sidebar text-sidebar-foreground"
          showCloseButton={false}
          side={side}
        >
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <SheetDescription className="sr-only">
            Navigation sidebar
          </SheetDescription>
          <div
            className="flex h-full w-full flex-col"
            data-slot="sidebar"
            data-state="expanded"
          >
            {children}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  const collapsed = collapsible !== "none" && !open;
  return (
    <aside
      aria-label={label}
      className={cn(
        "peer/sidebar group/sidebar relative flex h-full w-64 shrink-0 flex-col overflow-hidden bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out data-[collapsible=icon]:w-12 data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:border-0 motion-reduce:transition-none",
        side === "end" && "order-last",
        variant === "sidebar" && (side === "start" ? "border-e" : "border-s"),
        variant === "floating" &&
          "m-2 h-[calc(100%-1rem)] rounded-lg border shadow-sm data-[collapsible=icon]:w-12 data-[collapsible=offcanvas]:m-0",
        variant === "inset" && "bg-transparent",
        className,
      )}
      data-collapsible={collapsed ? collapsible : ""}
      data-side={side}
      data-slot="sidebar"
      data-variant={variant}
      data-state={collapsed ? "collapsed" : "expanded"}
      {...props}
    >
      {children}
    </aside>
  );
}

/** The page area next to the sidebar. */
export function SidebarInset({ className, ...props }: ComponentProps<"main">) {
  return (
    <main
      className={cn(
        "flex min-w-0 flex-1 flex-col overflow-auto bg-background",
        "peer-data-[variant=inset]/sidebar:m-2 peer-data-[variant=inset]/sidebar:rounded-xl peer-data-[variant=inset]/sidebar:border peer-data-[variant=inset]/sidebar:shadow-sm",
        "peer-data-[variant=inset]/sidebar:peer-data-[side=start]/sidebar:ms-0 peer-data-[variant=inset]/sidebar:peer-data-[side=end]/sidebar:me-0",
        className,
      )}
      data-slot="sidebar-inset"
      {...props}
    />
  );
}

/** Icon button that opens and closes the sidebar. */
export function SidebarTrigger({
  "aria-label": ariaLabel = "Toggle sidebar",
  onClick,
  ...props
}: Partial<ComponentProps<typeof IconButton>>) {
  const { toggle } = useSidebar();
  return (
    <IconButton
      aria-label={ariaLabel}
      data-slot="sidebar-trigger"
      onClick={(event) => {
        onClick?.(event);
        toggle();
      }}
      size="icon-sm"
      variant="ghost"
      {...props}
    >
      <PanelLeftIcon aria-hidden="true" className={mirrorInRtl} />
    </IconButton>
  );
}

export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-2 p-2", className)}
      data-slot="sidebar-header"
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-auto flex flex-col gap-2 p-2", className)}
      data-slot="sidebar-footer"
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden [scrollbar-width:thin]",
        className,
      )}
      data-slot="sidebar-content"
      {...props}
    />
  );
}

export function SidebarSeparator({
  className,
  ...props
}: ComponentProps<typeof Separator>) {
  return <Separator className={cn("mx-2 w-auto", className)} {...props} />;
}

export function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-1 p-2", className)}
      data-slot="sidebar-group"
      role="group"
      {...props}
    />
  );
}

/** Heading of a group; hidden while the sidebar is an icon rail. */
export function SidebarGroupLabel({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex h-8 shrink-0 items-center px-2 font-medium text-sidebar-foreground/70 text-xs group-data-[collapsible=icon]/sidebar:hidden",
        className,
      )}
      data-slot="sidebar-group-label"
      {...props}
    />
  );
}

export function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex min-w-0 flex-col gap-0.5", className)}
      data-slot="sidebar-menu"
      {...props}
    />
  );
}

export function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      className={cn("group/menu-item relative", className)}
      data-slot="sidebar-menu-item"
      {...props}
    />
  );
}

const menuButtonVariants = cva(
  "flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-start text-sm outline-none ring-sidebar-ring transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:px-0 group-data-[collapsible=icon]/sidebar:[&>span:not(:first-child)]:hidden group-data-[collapsible=icon]/sidebar:[&>svg:not(:first-child)]:hidden [&>svg]:size-4 [&>svg]:shrink-0 [&>span:last-child]:truncate",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "h-8",
        lg: "h-12",
        sm: "h-7 text-xs",
      },
    },
  },
);

/**
 * A row in the menu. Put an icon first and the label in a `<span>`; the label hides while collapsed
 * and `tooltip` names the row then. Use `asChild` to render your own link.
 */
export function SidebarMenuButton({
  asChild,
  isActive = false,
  tooltip,
  size,
  className,
  ...props
}: ComponentProps<typeof ark.button> &
  VariantProps<typeof menuButtonVariants> & {
    isActive?: boolean;
    tooltip?: ReactNode;
  }) {
  const { open, isMobile } = useSidebar();
  const button = (
    <ark.button
      asChild={asChild}
      className={cn(menuButtonVariants({ size }), className)}
      data-active={isActive}
      data-slot="sidebar-menu-button"
      {...(asChild ? {} : { type: "button" as const })}
      {...(isActive ? { "aria-current": "page" as const } : {})}
      {...props}
    />
  );
  if (!tooltip || open || isMobile) {
    return button;
  }
  return (
    <SimpleTooltip
      content={tooltip}
      positioning={{
        placement: document.dir === "rtl" ? "left" : "right",
      }}
    >
      {button}
    </SimpleTooltip>
  );
}

/** Small count or status at the end of a row. */
export function SidebarMenuBadge({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute end-1 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-md px-1 font-medium text-sidebar-foreground text-xs tabular-nums group-data-[collapsible=icon]/sidebar:hidden",
        className,
      )}
      data-slot="sidebar-menu-badge"
      {...props}
    />
  );
}

/** Nested list under a row. Hidden while collapsed. */
export function SidebarMenuSub({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "ms-3.5 flex min-w-0 flex-col gap-0.5 border-s px-2.5 py-0.5 group-data-[collapsible=icon]/sidebar:hidden",
        className,
      )}
      data-slot="sidebar-menu-sub"
      {...props}
    />
  );
}

export function SidebarMenuSubItem(props: ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" {...props} />;
}

export function SidebarMenuSubButton({
  isActive = false,
  className,
  ...props
}: ComponentProps<typeof ark.a> & { isActive?: boolean }) {
  return (
    <ark.a
      className={cn(
        "flex h-7 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground text-sm outline-none ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0",
        className,
      )}
      data-active={isActive}
      data-slot="sidebar-menu-sub-button"
      {...(isActive ? { "aria-current": "page" as const } : {})}
      {...props}
    />
  );
}

/** Thin strip on the sidebar edge: click to toggle. */
export function SidebarRail({
  className,
  "aria-label": ariaLabel = "Toggle sidebar",
  ...props
}: ComponentProps<"button">) {
  const { toggle } = useSidebar();
  return (
    <button
      aria-label={ariaLabel}
      className={cn(
        "absolute inset-y-0 end-0 z-10 hidden w-1 cursor-w-resize outline-none transition-colors hover:bg-sidebar-border focus-visible:bg-sidebar-ring sm:block group-data-[side=end]/sidebar:start-0 group-data-[side=end]/sidebar:end-auto",
        className,
      )}
      data-slot="sidebar-rail"
      onClick={toggle}
      tabIndex={-1}
      type="button"
      {...props}
    />
  );
}

/** Search or filter field styled for the sidebar. Hidden while collapsed. */
export function SidebarInput({
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-8 w-full bg-background shadow-none group-data-[collapsible=icon]/sidebar:hidden",
        className,
      )}
      data-slot="sidebar-input"
      {...props}
    />
  );
}

/** Icon button at the end of a row (e.g. "more"). `showOnHover` reveals it on hover or focus. */
export function SidebarMenuAction({
  className,
  showOnHover = false,
  ...props
}: ComponentProps<"button"> & { showOnHover?: boolean }) {
  return (
    <button
      className={cn(
        "absolute end-1 top-1.5 flex aspect-square w-5 cursor-pointer items-center justify-center rounded-md text-sidebar-foreground outline-none ring-sidebar-ring transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 group-data-[collapsible=icon]/sidebar:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        showOnHover &&
          "opacity-0 focus-visible:opacity-100 group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100",
        className,
      )}
      data-slot="sidebar-menu-action"
      type="button"
      {...props}
    />
  );
}

/** Placeholder row while the menu loads. */
export function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: ComponentProps<"div"> & { showIcon?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      data-slot="sidebar-menu-skeleton"
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" />}
      <Skeleton className="h-4 flex-1" />
    </div>
  );
}
