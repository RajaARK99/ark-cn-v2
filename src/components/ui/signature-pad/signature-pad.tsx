import { SignaturePad as ArkSignaturePad } from "@ark-ui/react/signature-pad";
import { EraserIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * A drawing surface for signatures (mouse, touch or pen). `onDrawEnd(details)` fires after each stroke;
 * `details.getDataUrl("image/png")` returns the picture. A clear button resets it.
 * Provide an alternative way to sign (typing a name) for people who cannot draw.
 */
export function SignaturePad({
  label,
  placeholder = "Sign here",
  clearLabel = "Clear signature",
  height = 160,
  className,
  onDrawEnd,
  ...props
}: Omit<ComponentProps<typeof ArkSignaturePad.Root>, "children"> & {
  label?: ReactNode;
  /** Hint shown on the baseline. */
  placeholder?: string;
  clearLabel?: string;
  /** Height in pixels. */
  height?: number;
}) {
  // The hidden input carries the drawing as a PNG data URL so it posts with a form.
  const [dataUrl, setDataUrl] = useState("");
  return (
    <ArkSignaturePad.Root
      className={cn("flex w-full max-w-md flex-col gap-1.5", className)}
      data-slot="signature-pad"
      onDrawEnd={(details) => {
        details.getDataUrl("image/png").then(setDataUrl);
        onDrawEnd?.(details);
      }}
      {...props}
    >
      {label && (
        <ArkSignaturePad.Label className="font-medium text-sm">
          {label}
        </ArkSignaturePad.Label>
      )}
      <ArkSignaturePad.Control
        className="relative touch-none rounded-lg border border-input bg-background shadow-xs/5 data-[disabled]:opacity-64"
        style={{ height }}
      >
        <ArkSignaturePad.Segment className="fill-foreground" />
        <ArkSignaturePad.Guide className="absolute inset-x-4 bottom-10 border-muted-foreground/40 border-b border-dashed" />
        <span className="pointer-events-none absolute start-4 bottom-4 text-muted-foreground text-xs">
          {placeholder}
        </span>
        <ArkSignaturePad.ClearTrigger aria-label={clearLabel} asChild>
          <Button
            className="absolute end-2 top-2"
            size="icon-xs"
            variant="ghost"
          >
            <EraserIcon aria-hidden="true" />
          </Button>
        </ArkSignaturePad.ClearTrigger>
      </ArkSignaturePad.Control>
      <ArkSignaturePad.HiddenInput value={dataUrl} />
    </ArkSignaturePad.Root>
  );
}
