import { Tabs as ArkTabs, useTabsContext } from "@ark-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export type TabsVariant = "default" | "underline";
export type TabsSize = "sm" | "default" | "lg";

const ListContext = createContext<{ size: TabsSize; variant: TabsVariant }>({
  size: "default",
  variant: "default",
});

/**
 * Root. Controlled with `value` / `onValueChange`, or uncontrolled with `defaultValue`.
 * `orientation="vertical"` stacks the tabs beside the panel and switches arrow keys.
 */
export function Tabs({
  className,
  ...props
}: ComponentProps<typeof ArkTabs.Root>) {
  return (
    <ArkTabs.Root
      className={cn(
        "flex flex-col gap-2 data-[orientation=vertical]:flex-row",
        className,
      )}
      data-slot="tabs"
      {...props}
    />
  );
}

export function TabsList({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<typeof ArkTabs.List> & {
  /** `default` is a pill with a sliding highlight; `underline` is a line under the active tab. */
  variant?: TabsVariant;
  size?: TabsSize;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  return (
    <ArkTabs.List
      ref={listRef}
      className={cn(
        "relative z-0 flex w-fit items-center gap-x-0.5 text-muted-foreground data-[orientation=vertical]:flex-col",
        variant === "default"
          ? "rounded-lg bg-muted p-0.5 text-muted-foreground/72"
          : "gap-x-1 data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-s",
        className,
      )}
      data-size={size}
      data-slot="tabs-list"
      data-variant={variant}
      {...props}
    >
      <ListContext.Provider value={{ size, variant }}>
        {children}
      </ListContext.Provider>
      <TabsIndicator listRef={listRef} variant={variant} />
    </ArkTabs.List>
  );
}

/**
 * Highlight that slides to the active tab. We measure the selected trigger ourselves:
 * Ark's `Tabs.Indicator` never receives a size in this setup, so it stayed hidden.
 */
function TabsIndicator({
  listRef,
  variant,
}: {
  listRef: RefObject<HTMLDivElement | null>;
  variant: TabsVariant;
}) {
  const tabs = useTabsContext();
  const [rect, setRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const [animate, setAnimate] = useState(false);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      setVertical(list.getAttribute("data-orientation") === "vertical");
      const active = list.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]',
      );
      if (!active) return setRect(null);
      setRect({
        height: active.offsetHeight,
        left: active.offsetLeft,
        top: active.offsetTop,
        width: active.offsetWidth,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    for (const tab of list.querySelectorAll('[role="tab"]'))
      observer.observe(tab);
    // Slide only after the first placement, so the indicator does not fly in on load.
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [listRef, tabs.value]);

  if (!rect) return null;
  const line = variant === "underline";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute",
        animate &&
          "transition-[left,top,width,height] duration-200 ease-in-out motion-reduce:transition-none",
        line
          ? "z-10 bg-primary"
          : "-z-1 rounded-md bg-background not-dark:bg-clip-padding shadow-sm/5 dark:bg-input",
      )}
      data-orientation={vertical ? "vertical" : "horizontal"}
      data-slot="tabs-indicator"
      style={
        line
          ? vertical
            ? {
                height: rect.height,
                insetInlineStart: 0,
                top: rect.top,
                width: 2,
              }
            : { bottom: 0, height: 2, left: rect.left, width: rect.width }
          : rect
      }
    />
  );
}

const tabVariants = cva(
  "relative flex shrink-0 grow cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium text-base outline-none transition-[color,background-color,box-shadow] hover:text-foreground/80 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64 data-disabled:pointer-events-none data-disabled:opacity-64 data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-selected:text-foreground sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "h-8 gap-1.5 px-[calc(--spacing(3)-1px)] sm:h-7",
        lg: "h-9 gap-2 px-[calc(--spacing(3.5)-1px)] sm:h-8",
        sm: "h-7 gap-1 px-[calc(--spacing(2.5)-1px)] text-sm sm:h-6 sm:text-xs",
      },
    },
  },
);

export function TabsTrigger({
  className,
  size,
  ...props
}: ComponentProps<typeof ArkTabs.Trigger> & VariantProps<typeof tabVariants>) {
  const list = useContext(ListContext);
  return (
    <ArkTabs.Trigger
      className={cn(
        tabVariants({ size: size ?? list.size }),
        list.variant === "underline" &&
          "hover:bg-accent data-[orientation=horizontal]:rounded-b-none data-[orientation=vertical]:rounded-s-none",
        className,
      )}
      data-slot="tabs-trigger"
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof ArkTabs.Content>) {
  return (
    <ArkTabs.Content
      className={cn("flex-1 outline-none", className)}
      data-slot="tabs-content"
      {...props}
    />
  );
}

export { TabsContent as TabsPanel, TabsTrigger as TabsTab };
