import { Avatar as ArkAvatar } from "@ark-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-muted align-middle font-medium text-muted-foreground",
  {
    defaultVariants: { shape: "circle", size: "default" },
    variants: {
      shape: { circle: "rounded-full", square: "rounded-lg" },
      size: {
        "2xl": "size-16 text-lg",
        default: "size-8 text-xs",
        lg: "size-10 text-sm",
        sm: "size-6 text-[10px]",
        xl: "size-12 text-base",
        xs: "size-5 text-[9px]",
      },
    },
  },
);

export type AvatarProps = ComponentProps<typeof ArkAvatar.Root> &
  VariantProps<typeof avatarVariants>;

/**
 * Root. Compose with `AvatarImage` and `AvatarFallback`; the fallback shows while the image
 * loads or if it fails. Give the root an `aria-label` (or the image an `alt`) naming the person.
 */
export function Avatar({ className, size, shape, ...props }: AvatarProps) {
  return (
    <ArkAvatar.Root
      className={cn(avatarVariants({ shape, size }), className)}
      data-slot="avatar"
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  alt = "",
  ...props
}: ComponentProps<typeof ArkAvatar.Image>) {
  return (
    <ArkAvatar.Image
      alt={alt}
      className={cn("size-full object-cover", className)}
      data-slot="avatar-image"
      {...props}
    />
  );
}

/** Initials or an icon, shown until the image is ready. */
export function AvatarFallback({
  className,
  ...props
}: ComponentProps<typeof ArkAvatar.Fallback>) {
  return (
    <ArkAvatar.Fallback
      className={cn(
        "flex size-full items-center justify-center uppercase",
        className,
      )}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}

/** Overlapping stack. Pass `max` with `total` to show a "+N" tail. */
export function AvatarGroup({
  className,
  children,
  max,
  total,
  ...props
}: ComponentProps<"div"> & {
  /** Show at most this many children, then a "+N" avatar. */
  max?: number;
  /** Total people when it exceeds the children given. */
  total?: number;
}) {
  const items = Array.isArray(children) ? children : [children];
  const shown = max === undefined ? items : items.slice(0, max);
  const extra = (total ?? items.length) - shown.length;
  return (
    <div
      className={cn(
        "flex items-center *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background [&>*:not(:first-child)]:-ms-2",
        className,
      )}
      data-slot="avatar-group"
      role="group"
      {...props}
    >
      {shown}
      {extra > 0 && (
        <span
          className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground text-xs ring-2 ring-background"
          data-slot="avatar-group-count"
        >
          +{extra}
        </span>
      )}
    </div>
  );
}
