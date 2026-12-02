import { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { ark } from "@ark-ui/react/factory";
import { Portal } from "@ark-ui/react/portal";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckIcon, ChevronRightIcon, XIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  useContext,
  useState,
} from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import { menuItemVariants } from "../dropdown-menu";

type DrawerPosition = "bottom" | "top" | "start" | "end";
type DrawerEdge = DrawerPosition;

// `position` is where the panel sits; Ark wants the direction you swipe to dismiss it.
const swipeFor = {
  bottom: "down",
  end: "end",
  start: "start",
  top: "up",
} as const;
const edgeFor = {
  down: "bottom",
  end: "end",
  start: "start",
  up: "top",
} as const;

type SwipeDirection = keyof typeof edgeFor;

const EdgeContext = createContext<DrawerEdge>("bottom");
// 0 outside any drawer; each nested `Drawer` adds one. Nested drawers skip their own backdrop dimming.
const DepthContext = createContext(0);

export type DrawerProps = ComponentProps<typeof ArkDrawer.Root> & {
  /**
   * Which edge the drawer opens from. Logical, so `start` / `end` flip in RTL.
   * Default `bottom`. Sets the swipe-to-dismiss direction for you.
   */
  position?: DrawerPosition;
};

/**
 * A panel you can also drag away. Nest a `Drawer` inside a `DrawerContent` for stacked
 * drawers, and pass `snapPoints={[0.5, 1]}` (bottom only) for resting heights.
 */
export function Drawer({ position, swipeDirection, ...props }: DrawerProps) {
  // `swipeDirection` stays supported for direct Ark-style use; `position` wins when both are given.
  const swipe: SwipeDirection =
    (position ? swipeFor[position] : swipeDirection) ?? "down";
  const depth = useContext(DepthContext) + 1;
  return (
    <DepthContext.Provider value={depth}>
      <EdgeContext.Provider value={edgeFor[swipe]}>
        <ArkDrawer.Root
          lazyMount
          swipeDirection={swipe}
          unmountOnExit
          {...props}
        />
      </EdgeContext.Provider>
    </DepthContext.Provider>
  );
}

export function DrawerTrigger(props: ComponentProps<typeof ArkDrawer.Trigger>) {
  return <ArkDrawer.Trigger data-slot="drawer-trigger" {...props} />;
}

/** Closes the drawer. Use `asChild` to wrap a `Button` or a `DrawerMenuItem`. */
export function DrawerClose(
  props: ComponentProps<typeof ArkDrawer.CloseTrigger>,
) {
  return <ArkDrawer.CloseTrigger data-slot="drawer-close" {...props} />;
}

const drawerContentVariants = cva(
  // `after:` is the bleed: it extends the panel past its edge so a hard overdrag never shows a gap.
  "relative flex flex-col bg-popover text-popover-foreground shadow-lg/5 outline-none transition-[scale,translate,filter] duration-200 will-change-transform after:pointer-events-none after:absolute after:bg-popover data-nested-drawer-open:scale-[0.96] data-nested-drawer-open:brightness-90",
  {
    compoundVariants: [
      // Inset floats the panel away from the screen edge on larger screens.
      {
        class:
          "sm:mx-auto sm:mb-4 sm:max-h-[calc(85dvh-1rem)] sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-2xl sm:border sm:after:hidden",
        edge: "bottom",
        variant: "inset",
      },
      {
        class:
          "sm:mx-auto sm:mt-4 sm:max-h-[calc(85dvh-1rem)] sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-2xl sm:border sm:after:hidden",
        edge: "top",
        variant: "inset",
      },
      {
        class:
          "sm:my-4 sm:me-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:after:hidden",
        edge: "end",
        variant: "inset",
      },
      {
        class:
          "sm:my-4 sm:ms-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:after:hidden",
        edge: "start",
        variant: "inset",
      },
    ],
    defaultVariants: { edge: "bottom", variant: "default" },
    variants: {
      edge: {
        bottom:
          "max-h-[85dvh] w-full origin-bottom border-t data-nested-drawer-open:-translate-y-3 after:inset-x-0 after:top-full after:h-48 data-[state=closed]:animate-slide-out-to-bottom data-[state=open]:animate-slide-in-from-bottom",
        end: "h-full w-3/4 max-w-sm border-s data-nested-drawer-open:-translate-x-3 rtl:data-nested-drawer-open:translate-x-3 after:inset-y-0 after:start-full after:w-48 data-[state=closed]:animate-slide-out-to-right data-[state=open]:animate-slide-in-from-right rtl:data-[state=closed]:animate-slide-out-to-left rtl:data-[state=open]:animate-slide-in-from-left",
        start:
          "h-full w-3/4 max-w-sm border-e data-nested-drawer-open:translate-x-3 rtl:data-nested-drawer-open:-translate-x-3 after:inset-y-0 after:end-full after:w-48 data-[state=closed]:animate-slide-out-to-left data-[state=open]:animate-slide-in-from-left rtl:data-[state=closed]:animate-slide-out-to-right rtl:data-[state=open]:animate-slide-in-from-right",
        top: "max-h-[85dvh] w-full origin-top border-b data-nested-drawer-open:translate-y-3 after:inset-x-0 after:bottom-full after:h-48 data-[state=closed]:animate-slide-out-to-top data-[state=open]:animate-slide-in-from-top",
      },
      variant: {
        default: "",
        inset: "",
        straight: "rounded-none",
      },
    },
  },
);

// Default corners round the side that faces the screen; `straight` and `inset` override this.
const defaultRadius = {
  bottom: "rounded-t-2xl",
  end: "rounded-s-2xl",
  start: "rounded-e-2xl",
  top: "rounded-b-2xl",
} as const;

const positionerEdge = {
  bottom: "items-end",
  end: "justify-end",
  start: "justify-start",
  top: "items-start",
} as const;

export type DrawerContentProps = ComponentProps<typeof ArkDrawer.Content> &
  Pick<VariantProps<typeof drawerContentVariants>, "variant"> & {
    /** Show the drag handle on top and bottom drawers. Default true. */
    showGrabber?: boolean;
    showCloseButton?: boolean;
    closeLabel?: string;
  };

export function DrawerContent({
  className,
  children,
  variant = "default",
  showGrabber = true,
  showCloseButton = false,
  closeLabel = "Close",
  ...props
}: DrawerContentProps) {
  const edge = useContext(EdgeContext);
  const nested = useContext(DepthContext) > 1;
  const horizontalEdge = edge === "top" || edge === "bottom";
  const grabber = (
    <ArkDrawer.Grabber
      className="flex cursor-grab justify-center py-3 active:cursor-grabbing"
      data-slot="drawer-grabber"
    >
      <ArkDrawer.GrabberIndicator className="h-1.5 w-12 rounded-full bg-muted-foreground/32" />
    </ArkDrawer.Grabber>
  );
  return (
    <Portal>
      <ArkDrawer.Backdrop
        className={cn(
          "fixed inset-0 z-50 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in",
          // The parent's backdrop already dims the page; stacking more would smother the drawers behind.
          !nested && "bg-black/32 backdrop-blur-sm",
        )}
        data-slot="drawer-backdrop"
      />
      <ArkDrawer.Positioner
        className={cn("fixed inset-0 z-50 flex", positionerEdge[edge])}
        data-slot="drawer-positioner"
      >
        <ArkDrawer.Context>
          {(drawer) => (
            <ArkDrawer.Content
              className={cn(
                drawerContentVariants({ edge, variant }),
                variant === "default" && defaultRadius[edge],
                // Snap points are fractions of the viewport, so the panel is as tall as the viewport
                // and Ark slides it to the chosen height.
                drawer.snapPoints.length > 1 && "h-dvh max-h-none",
                className,
              )}
              data-slot="drawer-content"
              data-variant={variant}
              {...props}
            >
              {showGrabber && horizontalEdge && edge === "bottom" && grabber}
              {children}
              {showGrabber && horizontalEdge && edge === "top" && grabber}
              {showCloseButton && (
                <ArkDrawer.CloseTrigger asChild>
                  <Button
                    aria-label={closeLabel}
                    className="absolute end-2 top-2"
                    size="icon"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </ArkDrawer.CloseTrigger>
              )}
            </ArkDrawer.Content>
          )}
        </ArkDrawer.Context>
      </ArkDrawer.Positioner>
    </Portal>
  );
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 px-6 pt-6 pb-4 [[data-slot=drawer-grabber]+&]:pt-2",
        className,
      )}
      data-slot="drawer-header"
      {...props}
    />
  );
}

/** Scrollable body between header and footer. Dragging on it scrolls instead of closing. */
export function DrawerPanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("min-h-0 flex-1 overflow-y-auto px-6 pb-4", className)}
      data-slot="drawer-panel"
      {...props}
    />
  );
}

export function DrawerFooter({
  className,
  variant = "default",
  ...props
}: ComponentProps<"div"> & { variant?: "default" | "bare" }) {
  return (
    <div
      className={cn(
        "mt-auto flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end",
        variant === "default" && "border-t bg-muted/72 py-4",
        variant === "bare" && "pt-2 pb-6",
        className,
      )}
      data-slot="drawer-footer"
      {...props}
    />
  );
}

export function DrawerTitle({
  className,
  ...props
}: ComponentProps<typeof ArkDrawer.Title>) {
  return (
    <ArkDrawer.Title
      className={cn("font-bold font-heading text-xl leading-none", className)}
      data-slot="drawer-title"
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: ComponentProps<typeof ArkDrawer.Description>) {
  return (
    <ArkDrawer.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

/* ----------------------------- menu-style drawer ----------------------------- */

const touchMenuItem = "min-h-11 sm:min-h-8";

/** Container for `DrawerMenuItem`s: a tappable list, like a mobile action sheet. */
export function DrawerMenu({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-0.5 px-3 pb-3", className)}
      data-slot="drawer-menu"
      role="menu"
      {...props}
    />
  );
}

/** A row in a `DrawerMenu`. It does not close the drawer: wrap it in `DrawerClose asChild` for that. */
export function DrawerMenuItem({
  className,
  variant,
  ...props
}: ComponentProps<typeof ark.button> & VariantProps<typeof menuItemVariants>) {
  return (
    <ark.button
      className={cn(
        menuItemVariants({ variant }),
        touchMenuItem,
        "w-full text-start",
        className,
      )}
      data-slot="drawer-menu-item"
      role="menuitem"
      type="button"
      {...props}
    />
  );
}

export function DrawerMenuGroup({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-0.5", className)}
      data-slot="drawer-menu-group"
      role="group"
      {...props}
    />
  );
}

export function DrawerMenuGroupLabel({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "px-2 py-1.5 font-medium text-muted-foreground text-xs",
        className,
      )}
      data-slot="drawer-menu-group-label"
      {...props}
    />
  );
}

export function DrawerMenuSeparator({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("mx-2 my-1 h-px bg-border", className)}
      data-slot="drawer-menu-separator"
      {...props}
    />
  );
}

/** A menu row that opens a nested drawer. Render it inside a nested `Drawer`. */
export function DrawerMenuTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkDrawer.Trigger>) {
  return (
    <ArkDrawer.Trigger
      className={cn(
        menuItemVariants(),
        touchMenuItem,
        "w-full text-start",
        className,
      )}
      data-slot="drawer-menu-trigger"
      {...props}
    >
      {children}
      <ChevronRightIcon
        aria-hidden="true"
        className={cn("ms-auto", mirrorInRtl)}
      />
    </ArkDrawer.Trigger>
  );
}

export function DrawerMenuCheckboxItem({
  className,
  children,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  variant = "check",
  ...props
}: Omit<ComponentProps<"button">, "onChange"> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** `check` shows a tick when on; `switch` shows a toggle. */
  variant?: "check" | "switch";
}) {
  const [inner, setInner] = useState(defaultChecked);
  const checked = checkedProp ?? inner;
  return (
    <button
      aria-checked={checked}
      className={cn(
        menuItemVariants(),
        touchMenuItem,
        "w-full text-start",
        className,
      )}
      data-slot="drawer-menu-checkbox-item"
      data-state={checked ? "checked" : "unchecked"}
      onClick={(event) => {
        props.onClick?.(event);
        if (checkedProp === undefined) setInner(!checked);
        onCheckedChange?.(!checked);
      }}
      role="menuitemcheckbox"
      type="button"
      {...props}
    >
      {children}
      {variant === "switch" ? (
        <span
          aria-hidden="true"
          className="ms-auto inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-input p-px transition-colors data-[state=checked]:bg-primary"
          data-state={checked ? "checked" : "unchecked"}
        >
          <span
            className="block size-4.5 rounded-full bg-background shadow-sm/5 transition-transform data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4"
            data-state={checked ? "checked" : "unchecked"}
          />
        </span>
      ) : (
        checked && (
          <CheckIcon aria-hidden="true" className="ms-auto text-foreground" />
        )
      )}
    </button>
  );
}

const RadioContext = createContext<{
  value?: string;
  onValueChange: (value: string) => void;
} | null>(null);

export function DrawerMenuRadioGroup({
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: Omit<ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  return (
    <RadioContext.Provider
      value={{
        onValueChange: (next) => {
          if (valueProp === undefined) setInner(next);
          onValueChange?.(next);
        },
        value,
      }}
    >
      <div
        className={cn("flex flex-col gap-0.5", className)}
        data-slot="drawer-menu-radio-group"
        role="group"
        {...props}
      />
    </RadioContext.Provider>
  );
}

export function DrawerMenuRadioItem({
  className,
  children,
  value,
  ...props
}: Omit<ComponentProps<"button">, "value"> & { value: string }) {
  const group = useContext(RadioContext);
  const checked = group?.value === value;
  return (
    <button
      aria-checked={checked}
      className={cn(
        menuItemVariants(),
        touchMenuItem,
        "w-full text-start",
        className,
      )}
      data-slot="drawer-menu-radio-item"
      data-state={checked ? "checked" : "unchecked"}
      onClick={(event) => {
        props.onClick?.(event);
        group?.onValueChange(value);
      }}
      role="menuitemradio"
      type="button"
      {...props}
    >
      {children}
      {checked && (
        <CheckIcon aria-hidden="true" className="ms-auto text-foreground" />
      )}
    </button>
  );
}
