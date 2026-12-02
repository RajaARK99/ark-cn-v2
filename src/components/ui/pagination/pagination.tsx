import { Pagination as ArkPagination } from "@ark-ui/react/pagination";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "../button";

export interface PaginationProps
  extends Omit<ComponentProps<typeof ArkPagination.Root>, "children"> {
  /** Also show first / last page buttons. */
  showEdges?: boolean;
  size?: "sm" | "default" | "lg";
  /** Show "Previous" / "Next" text beside the arrows. */
  showLabels?: boolean;
}

const iconSize = {
  default: "icon",
  lg: "icon-lg",
  sm: "icon-sm",
} as const;

/**
 * Page navigation. Give it `count` (total items) and `pageSize`; it works out the pages
 * and the "…" gaps. Control with `page` / `onPageChange({ page })`, or use `defaultPage`.
 */
export function Pagination({
  className,
  showEdges = false,
  size = "default",
  showLabels = false,
  ...props
}: PaginationProps) {
  const square = iconSize[size];
  const edgeProps: ButtonProps = { size: square, variant: "ghost" };
  return (
    <ArkPagination.Root
      className={cn("mx-auto flex w-full justify-center", className)}
      data-slot="pagination"
      {...props}
    >
      <ArkPagination.Context>
        {(pagination) => (
          <ul
            className="flex flex-row items-center gap-1"
            data-slot="pagination-content"
          >
            {showEdges && (
              <li>
                <ArkPagination.FirstTrigger asChild>
                  <Button {...edgeProps}>
                    <ChevronsLeftIcon
                      aria-hidden="true"
                      className={mirrorInRtl}
                    />
                  </Button>
                </ArkPagination.FirstTrigger>
              </li>
            )}
            <li>
              <ArkPagination.PrevTrigger asChild>
                <Button size={showLabels ? size : square} variant="ghost">
                  <ChevronLeftIcon aria-hidden="true" className={mirrorInRtl} />
                  {showLabels && (
                    <span className="max-sm:hidden">Previous</span>
                  )}
                </Button>
              </ArkPagination.PrevTrigger>
            </li>
            {pagination.pages.map((page, index) =>
              page.type === "page" ? (
                <li key={`page-${page.value}`}>
                  <ArkPagination.Item {...page} asChild>
                    <Button
                      size={square}
                      variant={
                        page.value === pagination.page ? "outline" : "ghost"
                      }
                    >
                      {page.value}
                    </Button>
                  </ArkPagination.Item>
                </li>
              ) : (
                <li key={`ellipsis-${String(index)}`}>
                  <ArkPagination.Ellipsis
                    className="flex size-9 items-center justify-center text-muted-foreground sm:size-8"
                    index={index}
                  >
                    <MoreHorizontalIcon aria-hidden="true" className="size-4" />
                  </ArkPagination.Ellipsis>
                </li>
              ),
            )}
            <li>
              <ArkPagination.NextTrigger asChild>
                <Button size={showLabels ? size : square} variant="ghost">
                  {showLabels && <span className="max-sm:hidden">Next</span>}
                  <ChevronRightIcon
                    aria-hidden="true"
                    className={mirrorInRtl}
                  />
                </Button>
              </ArkPagination.NextTrigger>
            </li>
            {showEdges && (
              <li>
                <ArkPagination.LastTrigger asChild>
                  <Button {...edgeProps}>
                    <ChevronsRightIcon
                      aria-hidden="true"
                      className={mirrorInRtl}
                    />
                  </Button>
                </ArkPagination.LastTrigger>
              </li>
            )}
          </ul>
        )}
      </ArkPagination.Context>
    </ArkPagination.Root>
  );
}
