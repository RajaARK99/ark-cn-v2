import { Marquee as ArkMarquee } from "@ark-ui/react/marquee";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const edgeBase =
  "pointer-events-none z-10 from-background to-transparent data-[side=end]:w-[15%] data-[side=start]:w-[15%] data-[side=bottom]:h-[25%] data-[side=top]:h-[25%] data-[side=start]:bg-linear-to-r data-[side=end]:bg-linear-to-l data-[side=top]:bg-linear-to-b data-[side=bottom]:bg-linear-to-t rtl:data-[side=start]:bg-linear-to-l rtl:data-[side=end]:bg-linear-to-r";

/**
 * A continuously scrolling strip (logos, announcements). Pass items as `children` (each a `MarqueeItem`).
 * Ark props: `side` (`start`, `end`, `top`, `bottom`; vertical needs a height), `speed` (px per second),
 * `spacing`, `reverse`, `autoFill` (repeat items to fill the width), `loopCount` (0 = forever),
 * `pauseOnInteraction`, `paused` / `defaultPaused`, `delay`. Motion stops for `prefers-reduced-motion`.
 * Give it an `aria-label`; offer a pause control for long-running content.
 */
export function Marquee({
  className,
  children,
  fade = true,
  ...props
}: ComponentProps<typeof ArkMarquee.Root> & {
  /** Fade the edges so items glide in and out. */
  fade?: boolean;
}) {
  const vertical = props.side === "top" || props.side === "bottom";
  return (
    <ArkMarquee.Root
      className={cn(
        "relative w-full overflow-hidden [&[data-paused]_*]:[animation-play-state:paused]!",
        vertical && "h-60",
        className,
      )}
      data-slot="marquee"
      {...props}
    >
      {fade && (
        <ArkMarquee.Edge
          className={cn(edgeBase, "absolute")}
          side={vertical ? "top" : "start"}
          style={
            vertical
              ? { insetInline: 0, top: 0 }
              : { bottom: 0, insetInlineStart: 0, top: 0 }
          }
        />
      )}
      <ArkMarquee.Viewport className="size-full">
        <ArkMarquee.Content className="[animation-delay:var(--marquee-delay)] [animation-duration:var(--marquee-duration)] [animation-iteration-count:var(--marquee-loop-count)] [animation-timing-function:linear] data-[reverse]:[animation-direction:reverse] data-[side=bottom]:[animation-name:marqueeY] data-[side=end]:[animation-name:marqueeX] data-[side=start]:[animation-name:marqueeX] data-[side=top]:[animation-name:marqueeY] motion-reduce:animate-none">
          {children}
        </ArkMarquee.Content>
      </ArkMarquee.Viewport>
      {fade && (
        <ArkMarquee.Edge
          className={cn(edgeBase, "absolute")}
          side={vertical ? "bottom" : "end"}
          style={
            vertical
              ? { bottom: 0, insetInline: 0 }
              : { bottom: 0, insetInlineEnd: 0, top: 0 }
          }
        />
      )}
    </ArkMarquee.Root>
  );
}

export function MarqueeItem({
  className,
  ...props
}: ComponentProps<typeof ArkMarquee.Item>) {
  return (
    <ArkMarquee.Item
      className={cn("shrink-0", className)}
      data-slot="marquee-item"
      {...props}
    />
  );
}
