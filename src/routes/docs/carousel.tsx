import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselControls,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrev,
  CarouselProgress,
  CarouselSlides,
  CarouselThumbnails,
} from "@/components/ui/carousel";

export const Route = createFileRoute("/docs/carousel")({
  component: CarouselDocs,
});

function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

const palette = [
  "bg-chart-1/30",
  "bg-chart-2/30",
  "bg-chart-3/30",
  "bg-chart-4/30",
  "bg-chart-5/30",
];

/** A coloured tile standing in for an image. */
function Tile({ n, className = "h-40" }: { n: number; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg font-medium text-lg ${palette[(n - 1) % palette.length]} ${className}`}
    >
      {n}
    </div>
  );
}

const five = [1, 2, 3, 4, 5];

function Slides({
  className,
  count = 5,
}: {
  className?: string;
  count?: number;
}) {
  return (
    <CarouselSlides className={className}>
      {Array.from({ length: count }, (_, i) => (
        <CarouselItem index={i} key={`slide-${i + 1}`}>
          <Tile n={i + 1} />
        </CarouselItem>
      ))}
    </CarouselSlides>
  );
}

function ControlledCarousel() {
  const [page, setPage] = useState(0);
  return (
    <div className="flex max-w-md flex-col gap-3">
      <Carousel
        onPageChange={(d) => setPage(d.page)}
        page={page}
        slideCount={5}
      >
        <Slides />
        <CarouselControls />
      </Carousel>
      <p className="text-muted-foreground text-sm">
        Current page: {page + 1} of 5
      </p>
    </div>
  );
}

function ScrollToCarousel() {
  const [page, setPage] = useState(0);
  return (
    <div className="flex max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {five.map((n) => (
          <Button
            key={n}
            onClick={() => setPage(n - 1)}
            size="sm"
            variant={page === n - 1 ? "default" : "outline"}
          >
            Go to {n}
          </Button>
        ))}
      </div>
      <Carousel
        onPageChange={(d) => setPage(d.page)}
        page={page}
        slideCount={5}
      >
        <Slides />
      </Carousel>
    </div>
  );
}

function DynamicCarousel() {
  const [count, setCount] = useState(3);
  return (
    <div className="flex max-w-md flex-col gap-3">
      <div className="flex gap-2">
        <Button
          onClick={() => setCount((c) => Math.min(8, c + 1))}
          size="sm"
          variant="outline"
        >
          Add slide
        </Button>
        <Button
          onClick={() => setCount((c) => Math.max(1, c - 1))}
          size="sm"
          variant="outline"
        >
          Remove slide
        </Button>
        <span className="self-center text-muted-foreground text-sm">
          {count} slides
        </span>
      </div>
      <Carousel slideCount={count}>
        <Slides count={count} />
        <CarouselControls />
      </Carousel>
    </div>
  );
}

const widths = ["w-48", "w-72", "w-56", "w-80", "w-40"];

function CarouselDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Carousel</h1>
      <p className="mt-2 text-muted-foreground">
        Swipeable slides with arrows, dots, thumbnails, autoplay, vertical mode
        and more. Compose the parts you need.
      </p>

      <Example id="basic" note="Arrows with dots between them." title="Basic">
        <Carousel className="max-w-md" slideCount={5}>
          <Slides />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="arrows-sides"
        note="Compose the parts yourself: arrows around the slides, nothing else."
        title="Arrows beside the slides"
      >
        <Carousel className="max-w-md" slideCount={5}>
          <div className="flex items-center gap-2">
            <CarouselPrev />
            <Slides className="flex-1" />
            <CarouselNext />
          </div>
        </Carousel>
      </Example>

      <Example
        id="dots-only"
        note="Dots only; drag or swipe to move."
        title="Dots only"
      >
        <Carousel className="max-w-md" slideCount={5}>
          <Slides />
          <CarouselDots />
        </Carousel>
      </Example>

      <Example
        id="progress"
        note="CarouselProgress shows the position as text."
        title="With a counter"
      >
        <Carousel className="max-w-md" slideCount={5}>
          <Slides />
          <div className="flex items-center justify-between">
            <CarouselPrev />
            <CarouselProgress />
            <CarouselNext />
          </div>
        </Carousel>
      </Example>

      <Example
        id="vertical"
        note='orientation="vertical": give the slides a height.'
        title="Vertical"
      >
        <Carousel className="max-w-md" orientation="vertical" slideCount={5}>
          <Slides className="h-48" />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="thumbs"
        note="CarouselThumbnails: a preview per slide that jumps to it."
        title="Thumbnail indicators"
      >
        <Carousel className="max-w-md" slideCount={5}>
          <Slides />
          <CarouselThumbnails
            thumbnails={five.map((n) => (
              <Tile className="h-12 w-16 text-sm" key={n} n={n} />
            ))}
          />
        </Carousel>
      </Example>

      <Example id="thumbs-v" title="Vertical thumbnails">
        <Carousel className="max-w-md" orientation="vertical" slideCount={5}>
          <Slides className="h-48" />
          <CarouselThumbnails
            thumbnails={five.map((n) => (
              <Tile className="h-12 w-16 text-sm" key={n} n={n} />
            ))}
          />
        </Carousel>
      </Example>

      <Example
        id="loop"
        note="loop wraps from the last slide back to the first."
        title="Loop"
      >
        <Carousel className="max-w-md" loop slideCount={5}>
          <Slides />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="autoplay"
        note="autoplay advances on its own; the button pauses and resumes. It pauses while you hover or focus the slides."
        title="Autoplay"
      >
        <Carousel autoplay className="max-w-md" loop slideCount={5}>
          <Slides />
          <div className="flex items-center justify-between">
            <CarouselAutoplayToggle />
            <CarouselDots />
            <CarouselProgress />
          </div>
        </Carousel>
      </Example>

      <Example
        id="autoplay-delay"
        note="autoplay={{ delay: 1500 }} sets the interval in milliseconds."
        title="Autoplay with a custom delay"
      >
        <Carousel
          autoplay={{ delay: 1500 }}
          className="max-w-md"
          loop
          slideCount={5}
        >
          <Slides />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="controlled"
        note="page and onPageChange keep the carousel in your state."
        title="Controlled"
      >
        <ControlledCarousel />
      </Example>

      <Example
        id="scroll-to"
        note="Drive the carousel from outside with the controlled page."
        title="Scroll to a slide"
      >
        <ScrollToCarousel />
      </Example>

      <Example
        id="per-page"
        note="slidesPerPage={2}: several slides at once."
        title="Slides per page"
      >
        <Carousel className="max-w-xl" slideCount={6} slidesPerPage={2}>
          <Slides count={6} />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="per-move"
        note="slidesPerMove={1}: three visible, but each click moves one slide."
        title="Slides per move"
      >
        <Carousel
          className="max-w-2xl"
          slideCount={7}
          slidesPerMove={1}
          slidesPerPage={3}
        >
          <Slides count={7} />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="spacing"
        note='spacing="32px": the gap between slides.'
        title="Spacing"
      >
        <Carousel
          className="max-w-xl"
          slideCount={6}
          slidesPerPage={2}
          spacing="32px"
        >
          <Slides count={6} />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="padding"
        note='padding="48px" lets the next slide peek in from the side.'
        title="Peek at the next slide"
      >
        <Carousel className="max-w-md" padding="48px" slideCount={5}>
          <Slides />
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="center"
        note='CarouselItem snapAlign="center" rests the active slide in the middle.'
        title="Centred slides"
      >
        <Carousel
          className="max-w-xl"
          slideCount={7}
          slidesPerPage={1}
          spacing="16px"
          padding="25%"
        >
          <CarouselSlides>
            {Array.from({ length: 7 }, (_, i) => (
              <CarouselItem index={i} key={`c-${i + 1}`} snapAlign="center">
                <Tile n={i + 1} />
              </CarouselItem>
            ))}
          </CarouselSlides>
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="variable"
        note="autoSize: slides keep their own width instead of sharing the page."
        title="Variable sizes"
      >
        <Carousel
          autoSize
          className="max-w-xl"
          slideCount={5}
          slidesPerPage={1}
          spacing="12px"
        >
          <CarouselSlides>
            {widths.map((w, i) => (
              <CarouselItem index={i} key={w}>
                <Tile className={`h-32 ${w}`} n={i + 1} />
              </CarouselItem>
            ))}
          </CarouselSlides>
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="mouse-drag"
        note="allowMouseDrag: drag with the mouse as well as touch. Try dragging the slides."
        title="Mouse drag"
      >
        <Carousel allowMouseDrag className="max-w-md" slideCount={5}>
          <Slides />
          <CarouselDots />
        </Carousel>
      </Example>

      <Example
        id="dynamic"
        note="slideCount follows your data; add and remove slides."
        title="Dynamic slides"
      >
        <DynamicCarousel />
      </Example>

      <Example
        id="cards"
        note="Content cards instead of images."
        title="Card slides"
      >
        <Carousel
          className="max-w-xl"
          slideCount={4}
          slidesPerPage={2}
          spacing="12px"
        >
          <CarouselSlides>
            {["Starter", "Team", "Business", "Enterprise"].map((plan, i) => (
              <CarouselItem index={i} key={plan}>
                <Card>
                  <CardHeader>
                    <CardDescription>Plan</CardDescription>
                    <CardTitle>{plan}</CardTitle>
                  </CardHeader>
                  <p className="px-6 pb-6 text-muted-foreground text-sm">
                    Everything you need for {plan.toLowerCase()} usage.
                  </p>
                </Card>
              </CarouselItem>
            ))}
          </CarouselSlides>
          <CarouselControls />
        </Carousel>
      </Example>

      <Example
        id="rtl-note"
        note="Switch the page to RTL (top right): arrows mirror and the track reverses."
        title="Right to left"
      >
        <Carousel className="max-w-md" slideCount={5}>
          <Slides />
          <CarouselControls />
        </Carousel>
      </Example>
    </main>
  );
}
