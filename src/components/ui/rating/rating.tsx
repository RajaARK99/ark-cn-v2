import { RatingGroup as ArkRating } from "@ark-ui/react/rating-group";
import { StarIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const sizeClass = { default: "size-6", lg: "size-8", sm: "size-4" } as const;

/**
 * Star rating. `count` stars (default 5); control with `value` / `onValueChange({ value })`.
 * `allowHalf` allows half stars, `readOnly` shows a score, `disabled` blocks input.
 * Name it with `label` or `aria-label`.
 */
export function Rating({
  label,
  size = "default",
  className,
  ...props
}: Omit<ComponentProps<typeof ArkRating.Root>, "children"> & {
  label?: ReactNode;
  size?: keyof typeof sizeClass;
}) {
  const icon = sizeClass[size];
  return (
    <ArkRating.Root
      className={cn("flex flex-col gap-1.5", className)}
      data-slot="rating"
      {...props}
    >
      {label && (
        <ArkRating.Label className="font-medium text-sm">
          {label}
        </ArkRating.Label>
      )}
      <ArkRating.Control className="inline-flex items-center gap-0.5">
        <ArkRating.Context>
          {({ items }) =>
            items.map((index) => (
              <ArkRating.Item
                className="cursor-pointer rounded-sm text-muted-foreground/40 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed data-readonly:cursor-default data-highlighted:text-warning-foreground"
                index={index}
                key={index}
              >
                <ArkRating.ItemContext>
                  {({ half, highlighted }) => (
                    <span
                      className="relative block"
                      data-half={half || undefined}
                    >
                      <StarIcon
                        aria-hidden="true"
                        className={cn(
                          icon,
                          highlighted && !half && "fill-current",
                        )}
                      />
                      {half && (
                        <span className="absolute inset-0 w-1/2 overflow-hidden">
                          <StarIcon
                            aria-hidden="true"
                            className={cn(icon, "fill-current")}
                          />
                        </span>
                      )}
                    </span>
                  )}
                </ArkRating.ItemContext>
              </ArkRating.Item>
            ))
          }
        </ArkRating.Context>
        <ArkRating.HiddenInput />
      </ArkRating.Control>
    </ArkRating.Root>
  );
}
