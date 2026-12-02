import { Clipboard as ArkClipboard } from "@ark-ui/react/clipboard";
import { CheckIcon, CopyIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import { inputFieldClass, inputShellClass } from "../input";

/**
 * An icon button that copies `value` to the clipboard and shows a tick for a moment.
 * `timeout` (ms) is how long the tick stays. The button name changes to `copiedLabel` while copied.
 */
export function CopyButton({
  value,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  variant = "outline",
  size = "icon-sm",
  timeout,
  className,
  onStatusChange,
}: {
  value: string;
  copyLabel?: string;
  copiedLabel?: string;
  variant?: ComponentProps<typeof Button>["variant"];
  size?: ComponentProps<typeof Button>["size"];
  timeout?: number;
  className?: string;
  onStatusChange?: (details: { copied: boolean }) => void;
}) {
  return (
    <ArkClipboard.Root
      onStatusChange={onStatusChange}
      timeout={timeout}
      value={value}
    >
      <ArkClipboard.Context>
        {(clipboard) => (
          <ArkClipboard.Trigger asChild>
            <Button
              aria-label={clipboard.copied ? copiedLabel : copyLabel}
              className={className}
              size={size}
              variant={variant}
            >
              {clipboard.copied ? (
                <CheckIcon aria-hidden="true" />
              ) : (
                <CopyIcon aria-hidden="true" />
              )}
            </Button>
          </ArkClipboard.Trigger>
        )}
      </ArkClipboard.Context>
    </ArkClipboard.Root>
  );
}

/** A read-only field with the value and a copy button inside it (share links, API keys, commands). */
export function CopyField({
  value,
  label,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  className,
}: {
  value: string;
  label?: ReactNode;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}) {
  return (
    <ArkClipboard.Root
      className={cn("flex w-full max-w-md flex-col gap-1.5", className)}
      value={value}
    >
      {label && (
        <ArkClipboard.Label className="font-medium text-sm">
          {label}
        </ArkClipboard.Label>
      )}
      <ArkClipboard.Control className={cn(inputShellClass, "items-center")}>
        <ArkClipboard.Input className={cn(inputFieldClass, "truncate")} />
        <ArkClipboard.Context>
          {(clipboard) => (
            <ArkClipboard.Trigger asChild>
              <Button
                aria-label={clipboard.copied ? copiedLabel : copyLabel}
                className="mx-0.5 shrink-0"
                size="icon-xs"
                variant="ghost"
              >
                {clipboard.copied ? (
                  <CheckIcon aria-hidden="true" />
                ) : (
                  <CopyIcon aria-hidden="true" />
                )}
              </Button>
            </ArkClipboard.Trigger>
          )}
        </ArkClipboard.Context>
      </ArkClipboard.Control>
    </ArkClipboard.Root>
  );
}
