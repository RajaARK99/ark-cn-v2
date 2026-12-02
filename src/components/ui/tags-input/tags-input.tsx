import { TagsInput as ArkTagsInput } from "@ark-ui/react/tags-input";
import { XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { inputShellClass } from "../input";

/**
 * Type and press Enter (or the delimiter, a comma by default) to add a tag; Backspace removes the
 * last one; click a tag to edit it. Control with `value` / `onValueChange({ value })`.
 * Props like `max`, `validate`, `addOnPaste`, `editable`, `delimiter`, `disabled`, `invalid`, `readOnly`
 * come from Ark.
 */
export function TagsInput({
  label,
  placeholder = "Add tag…",
  clearable = false,
  clearLabel = "Clear all",
  removeLabel = (tag: string) => `Remove ${tag}`,
  description,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkTagsInput.Root>, "children"> & {
  label?: ReactNode;
  placeholder?: string;
  /** Show a clear-all button while there are tags. */
  clearable?: boolean;
  clearLabel?: string;
  /** Accessible name of each tag's remove button. */
  removeLabel?: (tag: string) => string;
  description?: ReactNode;
}) {
  return (
    <ArkTagsInput.Root
      className={cn("flex w-full max-w-md flex-col gap-1.5", className)}
      data-slot="tags-input"
      {...props}
    >
      {label && (
        <ArkTagsInput.Label className="font-medium text-sm data-disabled:opacity-64">
          {label}
        </ArkTagsInput.Label>
      )}
      <ArkTagsInput.Control
        className={cn(
          inputShellClass,
          "min-h-9 flex-wrap items-center gap-1 px-1.5 py-1 has-[[data-focus]]:border-ring has-[[data-focus]]:ring-[3px] has-[[data-invalid]]:border-destructive/36 data-[focus]:border-ring data-[focus]:ring-[3px] data-[invalid]:border-destructive/36 data-disabled:opacity-64 sm:min-h-8",
        )}
        data-slot="tags-input-control"
      >
        <ArkTagsInput.Context>
          {(api) => (
            <>
              {api.value.map((tag, index) => (
                <ArkTagsInput.Item
                  index={index}
                  key={`${tag}-${index}`}
                  value={tag}
                >
                  <ArkTagsInput.ItemPreview className="inline-flex h-6 items-center gap-1 rounded-md bg-secondary ps-2 pe-1 font-medium text-secondary-foreground text-xs data-highlighted:ring-2 data-highlighted:ring-ring data-[disabled]:opacity-64">
                    <ArkTagsInput.ItemText>{tag}</ArkTagsInput.ItemText>
                    <ArkTagsInput.ItemDeleteTrigger
                      aria-label={removeLabel(tag)}
                      className="inline-flex size-4 cursor-pointer items-center justify-center rounded-sm opacity-70 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <XIcon aria-hidden="true" className="size-3" />
                    </ArkTagsInput.ItemDeleteTrigger>
                  </ArkTagsInput.ItemPreview>
                  <ArkTagsInput.ItemInput className="h-6 w-24 rounded-md bg-background px-2 text-xs outline-none ring-2 ring-ring" />
                </ArkTagsInput.Item>
              ))}
              <ArkTagsInput.Input
                className="h-6 min-w-24 flex-1 bg-transparent px-1.5 text-base outline-none placeholder:text-muted-foreground/72 sm:text-sm"
                placeholder={placeholder}
              />
              {clearable && api.value.length > 0 && (
                <ArkTagsInput.ClearTrigger
                  aria-label={clearLabel}
                  className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <XIcon aria-hidden="true" className="size-4" />
                </ArkTagsInput.ClearTrigger>
              )}
            </>
          )}
        </ArkTagsInput.Context>
      </ArkTagsInput.Control>
      {description && (
        <span className="text-muted-foreground text-xs">{description}</span>
      )}
      <ArkTagsInput.HiddenInput />
    </ArkTagsInput.Root>
  );
}
