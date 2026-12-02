import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  defaultVariants: { size: "lg" },
  variants: {
    size: {
      full: "max-w-none",
      lg: "max-w-6xl",
      md: "max-w-4xl",
      sm: "max-w-2xl",
      xl: "max-w-7xl",
      xs: "max-w-xl",
    },
  },
});

/** Centres content with a maximum width and responsive side padding. */
export function Container({
  className,
  size,
  ...props
}: ComponentProps<"div"> & VariantProps<typeof containerVariants>) {
  return (
    <div
      className={cn(containerVariants({ size }), className)}
      data-slot="container"
      {...props}
    />
  );
}

const gapClass = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
} as const;

export type Gap = keyof typeof gapClass;

const alignClass = {
  baseline: "items-baseline",
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
} as const;

const justifyClass = {
  around: "justify-around",
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  evenly: "justify-evenly",
  start: "justify-start",
} as const;

export interface StackProps extends ComponentProps<"div"> {
  /** `column` (default) stacks vertically, `row` lays out horizontally. */
  direction?: "row" | "column";
  /** Space between children, in 4px steps. */
  gap?: Gap;
  align?: keyof typeof alignClass;
  justify?: keyof typeof justifyClass;
  /** Let children wrap onto new lines. */
  wrap?: boolean;
  /** Stack as a column on small screens and a row from `sm` up (only with `direction="row"`). */
  responsive?: boolean;
}

/** Flex layout with a consistent gap: a column by default, a row with `direction="row"`. */
export function Stack({
  direction = "column",
  gap = 4,
  align,
  justify,
  wrap = false,
  responsive = false,
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        "flex",
        direction === "row"
          ? responsive
            ? "flex-col sm:flex-row"
            : "flex-row"
          : "flex-col",
        gapClass[gap],
        align && alignClass[align],
        justify && justifyClass[justify],
        wrap && "flex-wrap",
        className,
      )}
      data-direction={direction}
      data-slot="stack"
      {...props}
    />
  );
}

/** Horizontal Stack. */
export function HStack(props: Omit<StackProps, "direction">) {
  return <Stack align="center" direction="row" {...props} />;
}

/** Vertical Stack. */
export function VStack(props: Omit<StackProps, "direction">) {
  return <Stack direction="column" {...props} />;
}

const colsClass = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  12: "grid-cols-12",
} as const;

const smColsClass = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-5",
  6: "sm:grid-cols-6",
  12: "sm:grid-cols-12",
} as const;

const mdColsClass = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
  12: "md:grid-cols-12",
} as const;

const lgColsClass = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  12: "lg:grid-cols-12",
} as const;

type Cols = keyof typeof colsClass;

export interface GridProps extends ComponentProps<"div"> {
  /** Columns at every size (mobile first). */
  cols?: Cols;
  /** Columns from `sm` (640px). */
  sm?: Cols;
  /** Columns from `md` (768px). */
  md?: Cols;
  /** Columns from `lg` (1024px). */
  lg?: Cols;
  gap?: Gap;
}

/** CSS grid with responsive column counts: `<Grid cols={1} sm={2} lg={4}>`. */
export function Grid({
  cols = 1,
  sm,
  md,
  lg,
  gap = 4,
  className,
  ...props
}: GridProps) {
  return (
    <div
      className={cn(
        "grid",
        colsClass[cols],
        sm && smColsClass[sm],
        md && mdColsClass[md],
        lg && lgColsClass[lg],
        gapClass[gap],
        className,
      )}
      data-slot="grid"
      {...props}
    />
  );
}

const spanClass = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  5: "col-span-5",
  6: "col-span-6",
  full: "col-span-full",
} as const;

/** A grid cell that spans several columns. */
export function GridItem({
  span = 1,
  className,
  ...props
}: ComponentProps<"div"> & { span?: keyof typeof spanClass }) {
  return (
    <div
      className={cn(spanClass[span], className)}
      data-slot="grid-item"
      {...props}
    />
  );
}

/** Pushes siblings apart inside a row Stack (takes the free space). */
export function Spacer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex-1", className)}
      data-slot="spacer"
      {...props}
    />
  );
}

/** A vertical rhythm helper: wraps a section with consistent top and bottom padding. */
export function Section({
  className,
  size = "md",
  ...props
}: ComponentProps<"section"> & { size?: "sm" | "md" | "lg" }) {
  return (
    <section
      className={cn(
        size === "sm" && "py-8",
        size === "md" && "py-12",
        size === "lg" && "py-20",
        className,
      )}
      data-slot="section"
      {...props}
    />
  );
}
