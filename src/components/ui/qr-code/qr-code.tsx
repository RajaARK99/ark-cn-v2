import { QrCode as ArkQrCode } from "@ark-ui/react/qr-code";
import { DownloadIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * A QR code for `value`. `size` is in pixels.
 *
 * - `color` and `background`: any CSS colour. Keep strong contrast (dark on light scans best).
 * - `gradient`: `[from, to]` colours instead of one `color`.
 * - `rounded`: rounds the frame; `padding` is the quiet zone around the code in pixels.
 * - `overlay`: something in the middle (a logo). The code then uses high error correction.
 * - `downloadName`: adds a download button.
 *
 * The code is an image: give it a `label` that says what it encodes.
 */
export function QrCode({
  value,
  size = 160,
  label,
  color = "#000000",
  background = "#ffffff",
  gradient,
  rounded = true,
  padding = 8,
  overlay,
  downloadName,
  downloadLabel = "Download QR code",
  encoding,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkQrCode.Root>, "value" | "children"> & {
  value: string;
  size?: number;
  /** Accessible name, e.g. "QR code for the invoice link". */
  label?: string;
  color?: string;
  background?: string;
  gradient?: [string, string];
  rounded?: boolean;
  padding?: number;
  overlay?: ReactNode;
  /** File name (without extension) for the download button. */
  downloadName?: string;
  downloadLabel?: string;
}) {
  const gradientId = useId().replace(/:/g, "");
  return (
    <ArkQrCode.Root
      className={cn("inline-flex flex-col items-start gap-2", className)}
      data-slot="qr-code"
      encoding={overlay ? { ecc: "H", ...encoding } : encoding}
      value={value}
      {...props}
    >
      <div
        className={cn(
          "relative border",
          rounded ? "rounded-lg" : "rounded-none",
        )}
        style={{ background, padding }}
      >
        <ArkQrCode.Frame
          aria-label={label}
          className="block"
          role="img"
          style={{ height: size, width: size }}
        >
          {gradient && (
            <defs>
              <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor={gradient[0]} />
                <stop offset="100%" stopColor={gradient[1]} />
              </linearGradient>
            </defs>
          )}
          <ArkQrCode.Pattern
            style={{ fill: gradient ? `url(#${gradientId})` : color }}
          />
        </ArkQrCode.Frame>
        {overlay && (
          <ArkQrCode.Overlay className="flex items-center justify-center">
            {overlay}
          </ArkQrCode.Overlay>
        )}
      </div>
      {downloadName && (
        <ArkQrCode.DownloadTrigger
          asChild
          fileName={downloadName}
          mimeType="image/png"
        >
          <Button size="sm" variant="outline">
            <DownloadIcon aria-hidden="true" />
            {downloadLabel}
          </Button>
        </ArkQrCode.DownloadTrigger>
      )}
    </ArkQrCode.Root>
  );
}
