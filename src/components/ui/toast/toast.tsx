import { Portal } from "@ark-ui/react/portal";
import {
  Toast as ArkToast,
  Toaster as ArkToaster,
  createToaster,
} from "@ark-ui/react/toast";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../button";
import { Spinner } from "../button/spinner";

/**
 * The app-wide toast store. Call it from anywhere:
 * `toaster.success({ title: "Saved" })`, `toaster.error(...)`, `toaster.info(...)`,
 * `toaster.warning(...)`, `toaster.loading(...)`, `toaster.create({ title, description, duration, action })`,
 * `toaster.promise(promise, { loading, success, error })` and `toaster.dismiss(id)`.
 * Render `<Toaster />` once near the root.
 */
export const toaster = createToaster({
  gap: 12,
  max: 4,
  overlap: true,
  placement: "bottom-end",
});

export type ToastPlacement =
  | "top-start"
  | "top"
  | "top-end"
  | "bottom-start"
  | "bottom"
  | "bottom-end";

export const toastPlacements: ToastPlacement[] = [
  "top-start",
  "top",
  "top-end",
  "bottom-start",
  "bottom",
  "bottom-end",
];

function makeToaster(placement: ToastPlacement) {
  return createToaster({ gap: 12, max: 4, overlap: true, placement });
}

const stores: Record<ToastPlacement, typeof toaster> = {
  bottom: makeToaster("bottom"),
  "bottom-end": toaster,
  "bottom-start": makeToaster("bottom-start"),
  top: makeToaster("top"),
  "top-end": makeToaster("top-end"),
  "top-start": makeToaster("top-start"),
};

/**
 * The toast store for a screen position, e.g. `toasterAt("top-start").success({ title: "Saved" })`.
 * `toaster` itself is the `bottom-end` store. Start/end follow the page direction (RTL aware).
 */
export function toasterAt(placement: ToastPlacement) {
  return stores[placement];
}

const icons: Record<string, ReactNode> = {
  error: (
    <CircleAlertIcon
      aria-hidden="true"
      className="text-destructive-foreground"
    />
  ),
  info: <InfoIcon aria-hidden="true" className="text-info-foreground" />,
  loading: <Spinner className="text-muted-foreground" />,
  success: (
    <CircleCheckIcon aria-hidden="true" className="text-success-foreground" />
  ),
  warning: (
    <TriangleAlertIcon aria-hidden="true" className="text-warning-foreground" />
  ),
};

/** Renders the toasts created through `toaster`. Mount it once, e.g. in the root layout. */
export function Toaster({ closeLabel = "Dismiss" }: { closeLabel?: string }) {
  return (
    <Portal>
      {toastPlacements.map((placement) => (
        <ToasterView
          closeLabel={closeLabel}
          key={placement}
          store={stores[placement]}
        />
      ))}
    </Portal>
  );
}

function ToasterView({
  store,
  closeLabel,
}: {
  store: typeof toaster;
  closeLabel: string;
}) {
  return (
    <>
      <ArkToaster toaster={store}>
        {(toast) => (
          <ArkToast.Root
            className="relative flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-lg border bg-popover not-dark:bg-clip-padding p-4 text-popover-foreground shadow-lg/5 [scale:var(--scale)] [translate:var(--x)_var(--y)] z-(--z-index) h-(--height) opacity-(--opacity) transition-[translate,scale,opacity,height] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)] will-change-[translate,opacity,scale] data-[state=closed]:duration-200 data-[state=closed]:ease-[cubic-bezier(0.06,0.71,0.55,1)] motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-4.5"
            data-slot="toast"
            data-type={toast.type}
            key={toast.id}
          >
            {toast.type && icons[toast.type] && (
              <span className="mt-0.5 shrink-0" data-slot="toast-icon">
                {icons[toast.type]}
              </span>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              {toast.title && (
                <ArkToast.Title className="font-medium text-sm leading-5">
                  {toast.title}
                </ArkToast.Title>
              )}
              {toast.description && (
                <ArkToast.Description className="text-muted-foreground text-sm">
                  {toast.description}
                </ArkToast.Description>
              )}
              {toast.action && (
                <ArkToast.ActionTrigger asChild>
                  <Button
                    className="mt-1 self-start"
                    size="xs"
                    variant="outline"
                  >
                    {toast.action.label}
                  </Button>
                </ArkToast.ActionTrigger>
              )}
            </div>
            {toast.closable !== false && (
              <ArkToast.CloseTrigger asChild>
                <Button
                  aria-label={closeLabel}
                  className="-me-1 -mt-1 shrink-0"
                  size="icon-xs"
                  variant="ghost"
                >
                  <XIcon aria-hidden="true" />
                </Button>
              </ArkToast.CloseTrigger>
            )}
          </ArkToast.Root>
        )}
      </ArkToaster>
    </>
  );
}
