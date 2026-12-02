import { Timer as ArkTimer } from "@ark-ui/react/timer";
import { PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

const units = {
  days: "days",
  hours: "hours",
  minutes: "minutes",
  seconds: "seconds",
} as const;

type Unit = keyof typeof units;

/**
 * A countdown or stopwatch. `countdown` + `startMs` count down from that many milliseconds
 * (`autoStart` begins immediately); without `countdown` it counts up. `units` picks which parts show.
 * Add `controls` for start, pause, resume and reset buttons. `onComplete` fires at zero.
 */
export function Timer({
  units: shown = ["hours", "minutes", "seconds"],
  controls = false,
  labels,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkTimer.Root>, "children"> & {
  units?: Unit[];
  controls?: boolean;
  labels?: {
    start?: string;
    pause?: string;
    resume?: string;
    reset?: string;
  };
}) {
  const text = {
    pause: "Pause",
    reset: "Reset",
    resume: "Resume",
    start: "Start",
    ...labels,
  };
  return (
    <ArkTimer.Root
      className={cn("inline-flex flex-col items-start gap-3", className)}
      data-slot="timer"
      {...props}
    >
      <ArkTimer.Area
        aria-live="off"
        className="flex items-center gap-1.5 font-mono text-3xl tabular-nums"
      >
        {shown.map((unit, i) => (
          <span className="flex items-center gap-1.5" key={unit}>
            {i > 0 && (
              <ArkTimer.Separator className="text-muted-foreground">
                :
              </ArkTimer.Separator>
            )}
            <span className="flex flex-col items-center">
              <ArkTimer.Item
                className="min-w-[2ch] rounded-md bg-muted px-2 py-1 text-center"
                type={unit}
              />
              <span className="mt-1 font-sans text-[10px] text-muted-foreground uppercase tracking-wide">
                {units[unit]}
              </span>
            </span>
          </span>
        ))}
      </ArkTimer.Area>
      {controls && (
        <ArkTimer.Control className="flex gap-2">
          <ArkTimer.Context>
            {(timer) => (
              <>
                {!timer.running && !timer.paused && (
                  <ArkTimer.ActionTrigger action="start" asChild>
                    <Button size="sm" variant="outline">
                      <PlayIcon aria-hidden="true" />
                      {text.start}
                    </Button>
                  </ArkTimer.ActionTrigger>
                )}
                {timer.running && (
                  <ArkTimer.ActionTrigger action="pause" asChild>
                    <Button size="sm" variant="outline">
                      <PauseIcon aria-hidden="true" />
                      {text.pause}
                    </Button>
                  </ArkTimer.ActionTrigger>
                )}
                {timer.paused && (
                  <ArkTimer.ActionTrigger action="resume" asChild>
                    <Button size="sm" variant="outline">
                      <PlayIcon aria-hidden="true" />
                      {text.resume}
                    </Button>
                  </ArkTimer.ActionTrigger>
                )}
                <ArkTimer.ActionTrigger action="reset" asChild>
                  <Button size="sm" variant="ghost">
                    <RotateCcwIcon aria-hidden="true" />
                    {text.reset}
                  </Button>
                </ArkTimer.ActionTrigger>
              </>
            )}
          </ArkTimer.Context>
        </ArkTimer.Control>
      )}
    </ArkTimer.Root>
  );
}
