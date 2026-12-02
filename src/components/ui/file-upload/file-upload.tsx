import { FileUpload as ArkFileUpload } from "@ark-ui/react/file-upload";
import { FileIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/** Root. Compose with `FileUploadDropzone`, `FileUploadTrigger` and `FileUploadList`. */
export function FileUpload({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkFileUpload.Root>) {
  return (
    <ArkFileUpload.Root
      className={cn("flex w-full flex-col gap-3", className)}
      data-slot="file-upload"
      {...props}
    >
      {children}
      <ArkFileUpload.HiddenInput />
    </ArkFileUpload.Root>
  );
}

export function FileUploadLabel({
  className,
  ...props
}: ComponentProps<typeof ArkFileUpload.Label>) {
  return (
    <ArkFileUpload.Label
      className={cn(
        "font-medium text-base/4.5 text-foreground sm:text-sm/4",
        className,
      )}
      data-slot="file-upload-label"
      {...props}
    />
  );
}

/** Drag-and-drop target. Also opens the file picker on click or Enter/Space. */
export function FileUploadDropzone({
  className,
  ...props
}: ComponentProps<typeof ArkFileUpload.Dropzone>) {
  return (
    <ArkFileUpload.Dropzone
      className={cn(
        "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-background p-6 text-center text-muted-foreground text-sm outline-none transition-colors data-dragging:border-ring data-dragging:bg-accent/50 data-focus-visible:ring-2 data-focus-visible:ring-ring data-focus-visible:ring-offset-1 data-focus-visible:ring-offset-background data-disabled:pointer-events-none data-disabled:opacity-64",
        className,
      )}
      data-slot="file-upload-dropzone"
      {...props}
    />
  );
}

/** Button that opens the file picker. Renders a `Button`; props go to the button. */
export function FileUploadTrigger({
  variant = "outline",
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <ArkFileUpload.Trigger asChild>
      <Button data-slot="file-upload-trigger" variant={variant} {...props} />
    </ArkFileUpload.Trigger>
  );
}

function formatBytes(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

/** Lists accepted files with name, size and a remove button. */
export function FileUploadList({
  className,
  removeLabel = "Remove",
}: {
  className?: string;
  /** Prefix for each remove button's accessible name (`Remove report.pdf`). */
  removeLabel?: string;
}) {
  return (
    <ArkFileUpload.Context>
      {({ acceptedFiles }) =>
        acceptedFiles.length > 0 ? (
          <ArkFileUpload.ItemGroup
            className={cn("flex flex-col gap-2", className)}
            data-slot="file-upload-list"
          >
            {acceptedFiles.map((file) => (
              <ArkFileUpload.Item
                className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2 text-sm"
                data-slot="file-upload-item"
                file={file}
                key={`${file.name}-${file.size}-${file.lastModified}`}
              >
                <FileIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <ArkFileUpload.ItemName className="truncate font-medium" />
                  <ArkFileUpload.ItemSizeText className="text-muted-foreground text-xs">
                    {formatBytes(file.size)}
                  </ArkFileUpload.ItemSizeText>
                </div>
                <ArkFileUpload.ItemDeleteTrigger asChild>
                  <Button
                    aria-label={`${removeLabel} ${file.name}`}
                    size="icon-xs"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </ArkFileUpload.ItemDeleteTrigger>
              </ArkFileUpload.Item>
            ))}
          </ArkFileUpload.ItemGroup>
        ) : null
      }
    </ArkFileUpload.Context>
  );
}
