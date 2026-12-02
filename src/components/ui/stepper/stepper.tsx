import { Steps as ArkSteps } from "@ark-ui/react/steps";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "../button";

/**
 * - `default`: numbered circle, title beside it, connector line.
 * - `centered`: circle with the title underneath, connector between circles.
 * - `icons`: larger circles that show your own `icon` (a tick once finished).
 * - `dots`: tiny dots on a line, title underneath. Compact.
 * - `bar`: a segmented progress bar with the title below each segment.
 * - `cards`: every step is a bordered card; the current one is highlighted.
 * - `numbered`: numbered circles on one continuous line, title underneath.
 *   Finished steps turn green with a tick badge, the current one is filled.
 *   Supports `maxVisible` to window long flows ("2 more steps").
 */
export type StepperVariant =
  | "default"
  | "centered"
  | "icons"
  | "dots"
  | "bar"
  | "cards"
  | "numbered";

interface StepperState {
  variant: StepperVariant;
  vertical: boolean;
  /** Window size; only set for the `numbered` variant. */
  max: number | undefined;
  start: number;
  setStart: Dispatch<SetStateAction<number>>;
  count: number;
}

const StepperContext = createContext<StepperState>({
  count: 0,
  max: undefined,
  setStart: () => {},
  start: 0,
  variant: "default",
  vertical: false,
});

/** Keeps the visible window around the current step when it changes. */
function FollowStep({ step, max }: { step: number; max: number }) {
  const { setStart } = useContext(StepperContext);
  useEffect(() => {
    setStart((s) => {
      if (step < s) {
        return step;
      }
      return step >= s + max ? step - max + 1 : s;
    });
  }, [step, max, setStart]);
  return null;
}

/**
 * Root. `count` is the number of steps. Control with `step` / `onStepChange({ step })`,
 * or `defaultStep`. Use `linear` to stop people jumping ahead of unfinished steps.
 * `variant` picks the look; every variant works with the same parts.
 * `maxVisible` (numbered variant) shows only that many steps at once, with
 * "N previous / N more steps" buttons for the rest.
 */
export function Stepper({
  className,
  variant = "default",
  maxVisible,
  children,
  ...props
}: ComponentProps<typeof ArkSteps.Root> & {
  variant?: StepperVariant;
  maxVisible?: number;
}) {
  const [start, setStart] = useState(0);
  const count = props.count ?? 0;
  const vertical = props.orientation === "vertical";
  const max =
    variant === "numbered" && maxVisible !== undefined && maxVisible < count
      ? maxVisible
      : undefined;

  return (
    <StepperContext.Provider
      value={{ count, max, setStart, start, variant, vertical }}
    >
      <ArkSteps.Root
        className={cn(
          "flex w-full flex-col gap-6 data-[orientation=vertical]:flex-row",
          className,
        )}
        data-slot="stepper"
        data-variant={variant}
        {...props}
      >
        {max !== undefined && (
          <ArkSteps.Context>
            {(steps) => <FollowStep max={max} step={steps.value} />}
          </ArkSteps.Context>
        )}
        {children}
      </ArkSteps.Root>
    </StepperContext.Provider>
  );
}

const plural = (n: number) => (n === 1 ? "step" : "steps");

/** Round button that reveals the steps outside the window. */
function StepperOverflow({
  direction,
  label,
}: {
  direction: "previous" | "next";
  label: string;
}) {
  const { max, count, setStart } = useContext(StepperContext);
  const Icon = direction === "previous" ? ArrowLeftIcon : ArrowRightIcon;
  return (
    <div
      className="relative flex min-w-0 flex-1 flex-col items-center"
      data-direction={direction}
      data-slot="stepper-overflow"
    >
      <button
        className="group flex cursor-pointer flex-col items-center gap-2 rounded-md px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() =>
          setStart((s) =>
            direction === "previous"
              ? Math.max(0, s - (max ?? 1))
              : Math.min(count - (max ?? 1), s + (max ?? 1)),
          )
        }
        type="button"
      >
        <span className="relative z-10 flex size-7 items-center justify-center rounded-full border border-foreground bg-background text-foreground">
          <Icon
            aria-hidden="true"
            className={cn("size-3.5", mirrorInRtl)}
            strokeWidth={2.5}
          />
        </span>
        <span className="text-center font-medium text-foreground text-sm leading-5">
          {label}
        </span>
      </button>
      {direction === "previous" && (
        <span
          aria-hidden="true"
          className="absolute start-[calc(50%+1.125rem)] top-3.5 h-px w-[calc(100%-2.25rem)] bg-border"
        />
      )}
    </div>
  );
}

export function StepperList({
  className,
  children,
  previousLabel = (n) => `${n} previous ${plural(n)}`,
  moreLabel = (n) => `${n} more ${plural(n)}`,
  ...props
}: ComponentProps<typeof ArkSteps.List> & {
  /** Label of the "show earlier steps" button, given how many are hidden. */
  previousLabel?: (hidden: number) => string;
  /** Label of the "show later steps" button, given how many are hidden. */
  moreLabel?: (hidden: number) => string;
}) {
  const { variant, max, start, count } = useContext(StepperContext);
  const hiddenBefore = max === undefined ? 0 : start;
  const hiddenAfter = max === undefined ? 0 : count - (start + max);
  return (
    <ArkSteps.List
      className={cn(
        "flex w-full items-start gap-2 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        (variant === "bar" || variant === "cards") && "gap-3",
        variant === "numbered" && "gap-0",
        className,
      )}
      data-slot="stepper-list"
      {...props}
    >
      {hiddenBefore > 0 && (
        <StepperOverflow
          direction="previous"
          label={previousLabel(hiddenBefore)}
        />
      )}
      {children}
      {hiddenAfter > 0 && (
        <StepperOverflow direction="next" label={moreLabel(hiddenAfter)} />
      )}
    </ArkSteps.List>
  );
}

const circle =
  "flex shrink-0 items-center justify-center rounded-full border bg-background font-medium text-muted-foreground text-xs transition-colors data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground data-current:border-primary data-current:text-foreground";

const numberedCircle =
  "relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border bg-background font-medium text-muted-foreground text-xs transition-colors data-complete:border-success data-complete:text-success data-current:border-primary data-current:bg-primary data-current:text-primary-foreground";

const connector =
  "h-px min-w-4 flex-1 bg-border transition-colors data-complete:bg-primary data-[orientation=vertical]:h-6 data-[orientation=vertical]:min-w-0 data-[orientation=vertical]:w-px data-[orientation=vertical]:flex-none";

/** Horizontal gap above the connector so it meets the middle of the indicator. */
const connectorTop: Record<StepperVariant, string> = {
  bar: "",
  cards: "",
  centered: "mt-4",
  default: "mt-3.5",
  dots: "mt-[4.5px]",
  icons: "mt-5",
  numbered: "",
};

/** Vertical: start margin that centres the connector under the indicator. */
const connectorStart: Record<StepperVariant, string> = {
  bar: "",
  cards: "",
  centered: "ms-[15.5px]",
  default: "ms-[13.5px]",
  dots: "ms-[4.5px]",
  icons: "ms-[19.5px]",
  numbered: "ms-[13.5px]",
};

/** The circle's content: your icon, a tick when finished, otherwise the step number. */
function CircleContent({
  index,
  icon,
  tickSize,
  keepNumber,
}: {
  index: number;
  icon?: ReactNode;
  tickSize: string;
  /** Show the number/icon even when finished (the tick becomes a badge elsewhere). */
  keepNumber?: boolean;
}) {
  return (
    <ArkSteps.Context>
      {(steps) =>
        index < steps.value && !keepNumber ? (
          <CheckIcon aria-hidden="true" className={tickSize} strokeWidth={3} />
        ) : (
          (icon ?? index + 1)
        )
      }
    </ArkSteps.Context>
  );
}

/** Small tick badge on the corner of a finished numbered circle. */
function TickBadge({ index }: { index: number }) {
  return (
    <ArkSteps.Context>
      {(steps) =>
        index < steps.value && (
          <span
            aria-hidden="true"
            className="absolute -end-1 -top-1 flex size-3.5 items-center justify-center rounded-full bg-success text-background"
            data-slot="stepper-badge"
          >
            <CheckIcon className="size-2.5" strokeWidth={4} />
          </span>
        )
      }
    </ArkSteps.Context>
  );
}

/**
 * One step in the header. `title` names it; `description` is optional; `icon` is shown
 * by the `icons` variant (and replaces the number elsewhere). Its look follows the root's `variant`.
 */
export function StepperItem({
  index,
  title,
  description,
  icon,
  className,
  ...props
}: ComponentProps<typeof ArkSteps.Item> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}) {
  const { variant, vertical, max, start, count } = useContext(StepperContext);
  if (max !== undefined && (index < start || index >= start + max)) {
    return null;
  }

  const hasConnector = variant !== "bar" && variant !== "cards";
  // Horizontal centred/numbered titles sit under the circle; vertical ones sit beside it.
  const stackedTitle =
    !vertical && (variant === "centered" || variant === "numbered");

  const labels = (
    <span
      className={cn(
        "flex flex-col",
        stackedTitle ? "items-center text-center" : "pt-0.5",
        variant === "dots" && "pt-0",
      )}
    >
      <span
        className={cn(
          "font-medium text-foreground text-sm leading-5",
          variant === "numbered" &&
            "text-muted-foreground group-data-complete:text-success group-data-current:text-primary",
        )}
      >
        {title}
      </span>
      {description && (
        <span className="text-muted-foreground text-xs">{description}</span>
      )}
    </span>
  );

  let indicator: ReactNode;
  switch (variant) {
    case "centered":
      indicator = (
        <ArkSteps.Indicator
          className={cn(circle, "size-8")}
          data-slot="stepper-indicator"
        >
          <CircleContent icon={icon} index={index} tickSize="size-4" />
        </ArkSteps.Indicator>
      );
      break;
    case "icons":
      indicator = (
        <ArkSteps.Indicator
          className={cn(
            circle,
            "size-10 [&_svg:not([class*='size-'])]:size-4.5",
          )}
          data-slot="stepper-indicator"
        >
          <CircleContent icon={icon} index={index} tickSize="size-4.5" />
        </ArkSteps.Indicator>
      );
      break;
    case "dots":
      indicator = (
        <ArkSteps.Indicator
          className={cn(
            "size-2.5 shrink-0 rounded-full bg-border ring-4 ring-transparent transition-all data-complete:bg-primary data-current:bg-primary data-current:ring-primary/20",
            vertical && "mt-[5px]",
          )}
          data-slot="stepper-indicator"
        />
      );
      break;
    case "bar":
      indicator = (
        <ArkSteps.Indicator
          className="h-1 w-full rounded-full bg-border transition-colors data-complete:bg-primary data-current:bg-primary/48"
          data-slot="stepper-indicator"
        />
      );
      break;
    case "numbered":
      indicator = (
        <ArkSteps.Indicator
          className={numberedCircle}
          data-slot="stepper-indicator"
        >
          <CircleContent icon={icon} index={index} keepNumber tickSize="" />
          <TickBadge index={index} />
        </ArkSteps.Indicator>
      );
      break;
    default:
      // `default` and `cards` share the small circle.
      indicator = (
        <ArkSteps.Indicator
          className={cn(circle, "size-7")}
          data-slot="stepper-indicator"
        >
          <CircleContent icon={icon} index={index} tickSize="size-3.5" />
        </ArkSteps.Indicator>
      );
  }

  const horizontalNumbered = variant === "numbered" && !vertical;
  const stackedInHorizontal =
    !vertical && (variant === "dots" || variant === "bar");

  return (
    <ArkSteps.Item
      className={cn(
        "flex items-start gap-2 data-[orientation=vertical]:flex-col",
        hasConnector ? "flex-1 last:flex-none" : "flex-1",
        horizontalNumbered &&
          "relative min-w-0 flex-col items-center gap-0 last:flex-1",
        className,
      )}
      data-slot="stepper-item"
      index={index}
      {...props}
    >
      <ArkSteps.Trigger
        className={cn(
          "group flex cursor-pointer items-start gap-2.5 rounded-md text-start outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none",
          variant === "centered" && !vertical && "flex-col items-center gap-2",
          variant === "numbered" &&
            !vertical &&
            "flex-col items-center gap-2 px-1",
          stackedInHorizontal && "flex-col items-start gap-2",
          variant === "bar" && "w-full",
          variant === "cards" &&
            "w-full rounded-lg border p-3 transition-colors hover:bg-accent/50 data-current:border-primary data-current:bg-primary/5",
        )}
        data-slot="stepper-trigger"
      >
        {indicator}
        {labels}
      </ArkSteps.Trigger>
      {hasConnector && index < count - 1 && (
        <ArkSteps.Separator
          className={cn(
            connector,
            !vertical && connectorTop[variant],
            vertical && connectorStart[variant],
            horizontalNumbered &&
              "absolute start-[calc(50%+1.125rem)] top-3.5 mt-0 w-[calc(100%-2.25rem)] min-w-0 flex-none data-complete:bg-success",
            variant === "numbered" && vertical && "data-complete:bg-success",
          )}
          data-slot="stepper-separator"
        />
      )}
    </ArkSteps.Item>
  );
}

/** Content shown while step `index` is current. */
export function StepperContent({
  className,
  ...props
}: ComponentProps<typeof ArkSteps.Content>) {
  return (
    <ArkSteps.Content
      className={cn("text-sm outline-none", className)}
      data-slot="stepper-content"
      {...props}
    />
  );
}

/** Content shown once every step is complete. */
export function StepperCompleted({
  className,
  ...props
}: ComponentProps<typeof ArkSteps.CompletedContent>) {
  return (
    <ArkSteps.CompletedContent
      className={cn("text-sm", className)}
      data-slot="stepper-completed"
      {...props}
    />
  );
}

export function StepperPrev({ variant = "outline", ...props }: ButtonProps) {
  return (
    <ArkSteps.PrevTrigger asChild>
      <Button variant={variant} {...props} />
    </ArkSteps.PrevTrigger>
  );
}

export function StepperNext({ ...props }: ButtonProps) {
  return (
    <ArkSteps.NextTrigger asChild>
      <Button {...props} />
    </ArkSteps.NextTrigger>
  );
}
