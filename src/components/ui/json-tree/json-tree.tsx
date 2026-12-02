import { JsonTreeView as ArkJsonTreeView } from "@ark-ui/react/json-tree-view";
import { ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

/**
 * A read-only, collapsible view of any JSON-like value (objects, arrays, dates, null ...), with value
 * types coloured. `data` is the value; `defaultExpandedDepth` opens that many levels (default 1).
 */
export function JsonTree({
  data,
  defaultExpandedDepth = 1,
  className,
  ...props
}: ComponentProps<typeof ArkJsonTreeView.Root>) {
  return (
    <ArkJsonTreeView.Root
      className={cn(
        "w-full rounded-lg border bg-muted/30 p-2 font-mono text-xs leading-relaxed",
        // structure
        "[&_[data-part=branch-content]]:relative [&_[data-part=branch-control]]:flex [&_[data-part=branch-control]]:select-none [&_[data-part=branch-control]]:rounded-sm [&_[data-part=branch-control]]:ps-[calc((var(--depth)-1)*0.75rem+0.25rem)] hover:[&_[data-part=branch-control]]:bg-accent/60",
        "[&_[data-part=branch-indicator]]:me-1 [&_[data-part=branch-indicator]]:inline-flex [&_[data-part=branch-indicator]]:items-center [&_[data-part=branch-indicator][data-state=open]]:rotate-90",
        "[&_[data-part=branch-indent-guide]]:absolute [&_[data-part=branch-indent-guide]]:h-full [&_[data-part=branch-indent-guide]]:w-px [&_[data-part=branch-indent-guide]]:bg-border [&_[data-part=branch-indent-guide]]:[inset-inline-start:calc((var(--depth)-1)*0.75rem+0.75rem)]",
        "[&_[data-part=item]]:relative [&_[data-part=item]]:flex [&_[data-part=item]]:rounded-sm [&_[data-part=item]]:ps-[calc((var(--depth)-1)*0.75rem+1.5rem)] hover:[&_[data-part=item]]:bg-accent/60",
        "[&_[data-part=item-text]]:flex [&_[data-part=branch-text]]:flex [&_[data-part=item-text]]:items-baseline [&_[data-part=branch-text]]:items-baseline",
        // value colours
        "[&_[data-type=string]]:text-success-foreground [&_[data-type=number]]:text-info-foreground [&_[data-type=date]]:text-info-foreground [&_[data-type=boolean]]:font-semibold [&_[data-type=boolean]]:text-warning-foreground [&_[data-type=null]]:font-semibold [&_[data-type=null]]:text-muted-foreground [&_[data-type=null]]:italic [&_[data-type=undefined]]:text-muted-foreground [&_[data-type=undefined]]:italic",
        "[&_[data-kind=key]]:font-medium [&_[data-kind=key]]:text-foreground [&_[data-kind=colon]]:mx-1 [&_[data-kind=colon]]:text-muted-foreground [&_[data-kind=brace]]:font-bold [&_[data-kind=preview-text]]:text-muted-foreground [&_[data-kind=preview-text]]:italic",
        className,
      )}
      data={data}
      data-slot="json-tree"
      defaultExpandedDepth={defaultExpandedDepth}
      {...props}
    >
      <ArkJsonTreeView.Tree
        arrow={
          <ChevronRightIcon
            aria-hidden="true"
            className={cn("size-3.5", mirrorInRtl)}
          />
        }
        className="flex flex-col"
      />
    </ArkJsonTreeView.Root>
  );
}
