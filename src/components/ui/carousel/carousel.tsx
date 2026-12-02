import { Carousel as ArkCarousel } from "@ark-ui/react/carousel";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * Swipeable slides. Pass `slideCount` and one `CarouselItem index={n}` per slide inside `CarouselSlides`.
 * Props from Ark: `orientation` (`horizontal` / `vertical`; give vertical slides a height),
 * `slidesPerPage`, `slidesPerMove`, `spacing`, `padding`, `loop`, `autoplay` (`true` or `{ delay }`),
 * `allowMouseDrag`, `autoSize` (slides keep their own width), `page` / `defaultPage` / `onPageChange({ page })`.
 * Compose controls from `CarouselPrev`, `CarouselNext`, `CarouselDots`, `CarouselThumbnails`,
 * `CarouselAutoplayToggle` and `CarouselProgress`, or use `CarouselControls` for arrows plus dots.
 */
export function Carousel({
  className,
  ...props
}: ComponentProps<typeof ArkCarousel.Root>) {
  return (
    <ArkCarousel.Root
      className={cn(
        "relative flex w-full flex-col gap-3 data-[orientation=vertical]:flex-row",
        className,
      )}
      data-slot="carousel"
      {...props}
    />
  );
}

export function CarouselSlides({
  className,
  ...props
}: ComponentProps<typeof ArkCarousel.ItemGroup>) {
  return (
    <ArkCarousel.ItemGroup
      className={cn(
        "min-h-0 min-w-0 flex-1 overflow-hidden rounded-lg",
        className,
      )}
      data-slot="carousel-slides"
      {...props}
    />
  );
}

/** One slide. `snapAlign` (`start`, `center`, `end`) sets where it rests when scrolled to. */
export function CarouselItem({
  className,
  ...props
}: ComponentProps<typeof ArkCarousel.Item>) {
  return (
    <ArkCarousel.Item
      className={cn("min-w-0", className)}
      data-slot="carousel-item"
      {...props}
    />
  );
}

export function CarouselPrev({
  "aria-label": ariaLabel = "Previous slide",
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "children">) {
  return (
    <ArkCarousel.PrevTrigger asChild>
      <Button
        aria-label={ariaLabel}
        className={cn("shrink-0", className)}
        size="icon-sm"
        variant="outline"
        {...props}
      >
        <ChevronLeftIcon
          aria-hidden="true"
          className={cn(
            mirrorInRtl,
            "group-data-[orientation=vertical]/carousel:rotate-90",
          )}
        />
      </Button>
    </ArkCarousel.PrevTrigger>
  );
}

export function CarouselNext({
  "aria-label": ariaLabel = "Next slide",
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "children">) {
  return (
    <ArkCarousel.NextTrigger asChild>
      <Button
        aria-label={ariaLabel}
        className={cn("shrink-0", className)}
        size="icon-sm"
        variant="outline"
        {...props}
      >
        <ChevronRightIcon
          aria-hidden="true"
          className={cn(
            mirrorInRtl,
            "group-data-[orientation=vertical]/carousel:rotate-90",
          )}
        />
      </Button>
    </ArkCarousel.NextTrigger>
  );
}

/** One dot per page. */
export function CarouselDots({
  className,
  dotLabel = (page: number) => `Go to slide ${page}`,
  ...props
}: ComponentProps<typeof ArkCarousel.IndicatorGroup> & {
  dotLabel?: (page: number) => string;
}) {
  return (
    <ArkCarousel.Context>
      {(api) => (
        <ArkCarousel.IndicatorGroup
          className={cn(
            "flex items-center justify-center gap-1.5 data-[orientation=vertical]:flex-col",
            className,
          )}
          data-slot="carousel-dots"
          {...props}
        >
          {api.pageSnapPoints.map((_, index) => (
            <ArkCarousel.Indicator
              aria-label={dotLabel(index + 1)}
              className="size-2 cursor-pointer rounded-full bg-border outline-none transition-all focus-visible:ring-2 focus-visible:ring-ring data-[current]:bg-primary data-[orientation=horizontal]:data-[current]:w-5 data-[orientation=vertical]:data-[current]:h-5"
              index={index}
              key={index}
            />
          ))}
        </ArkCarousel.IndicatorGroup>
      )}
    </ArkCarousel.Context>
  );
}

/**
 * A preview per slide that jumps to it. Pass one node per slide, e.g. small images.
 * `getLabel` names each thumbnail button for assistive technology.
 */
export function CarouselThumbnails({
  thumbnails,
  getLabel = (page: number) => `Go to slide ${page}`,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkCarousel.IndicatorGroup>, "children"> & {
  thumbnails: ReactNode[];
  getLabel?: (page: number) => string;
}) {
  return (
    <ArkCarousel.IndicatorGroup
      className={cn(
        "flex items-center justify-center gap-2 data-[orientation=vertical]:flex-col",
        className,
      )}
      data-slot="carousel-thumbnails"
      {...props}
    >
      {thumbnails.map((thumb, index) => (
        <ArkCarousel.Indicator
          aria-label={getLabel(index + 1)}
          className="shrink-0 cursor-pointer overflow-hidden rounded-md opacity-50 outline-none ring-offset-1 ring-offset-background transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring data-[current]:opacity-100 data-[current]:ring-2 data-[current]:ring-primary"
          index={index}
          key={index}
        >
          {thumb}
        </ArkCarousel.Indicator>
      ))}
    </ArkCarousel.IndicatorGroup>
  );
}

/** Play / pause button for \`autoplay\`. */
export function CarouselAutoplayToggle({
  playLabel = "Start autoplay",
  pauseLabel = "Pause autoplay",
  className,
}: {
  playLabel?: string;
  pauseLabel?: string;
  className?: string;
}) {
  return (
    <ArkCarousel.Context>
      {(api) => (
        <ArkCarousel.AutoplayTrigger asChild>
          <Button
            aria-label={api.isPlaying ? pauseLabel : playLabel}
            className={className}
            size="icon-sm"
            variant="outline"
          >
            <ArkCarousel.AutoplayIndicator
              fallback={<PlayIcon aria-hidden="true" />}
            >
              <PauseIcon aria-hidden="true" />
            </ArkCarousel.AutoplayIndicator>
          </Button>
        </ArkCarousel.AutoplayTrigger>
      )}
    </ArkCarousel.Context>
  );
}

/** "1 / 5" text. */
export function CarouselProgress({
  className,
  ...props
}: ComponentProps<typeof ArkCarousel.ProgressText>) {
  return (
    <ArkCarousel.ProgressText
      className={cn("text-muted-foreground text-sm tabular-nums", className)}
      data-slot="carousel-progress"
      {...props}
    />
  );
}

/** Previous and next buttons with the page dots between them (the common layout). */
export function CarouselControls({
  className,
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  showDots = true,
  dotLabel,
  ...props
}: Omit<ComponentProps<typeof ArkCarousel.Control>, "children"> & {
  previousLabel?: string;
  nextLabel?: string;
  showDots?: boolean;
  dotLabel?: (page: number) => string;
}) {
  return (
    <ArkCarousel.Control
      className={cn(
        "group/carousel flex items-center justify-between gap-3 data-[orientation=vertical]:flex-col",
        className,
      )}
      data-slot="carousel-controls"
      {...props}
    >
      <CarouselPrev aria-label={previousLabel} />
      {showDots && <CarouselDots dotLabel={dotLabel} />}
      <CarouselNext aria-label={nextLabel} />
    </ArkCarousel.Control>
  );
}
