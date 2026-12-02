import { createFileRoute } from "@tanstack/react-router";
import {
  BellIcon,
  HomeIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  UploadIcon,
  UserIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tour, type TourStep, useTour } from "@/components/ui/tour";

export const Route = createFileRoute("/docs/tour")({
  component: TourDocs,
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

const target = (id: string) => () => document.getElementById(id);

/** A tiny app toolbar the tooltip steps can point at. Ids are unique per demo. */
function Toolbar({ prefix }: { prefix: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border p-3">
      <Button
        id={`${prefix}-home`}
        size="icon"
        variant="ghost"
        aria-label="Home"
      >
        <HomeIcon aria-hidden="true" />
      </Button>
      <Button
        id={`${prefix}-search`}
        size="icon"
        variant="ghost"
        aria-label="Search"
      >
        <SearchIcon aria-hidden="true" />
      </Button>
      <Button id={`${prefix}-new`} size="sm" variant="outline">
        <PlusIcon aria-hidden="true" />
        New
      </Button>
      <Button id={`${prefix}-upload`} size="sm" variant="outline">
        <UploadIcon aria-hidden="true" />
        Upload
      </Button>
      <span className="flex-1" />
      <Button
        id={`${prefix}-alerts`}
        size="icon"
        variant="ghost"
        aria-label="Alerts"
      >
        <BellIcon aria-hidden="true" />
      </Button>
      <Button
        id={`${prefix}-settings`}
        size="icon"
        variant="ghost"
        aria-label="Settings"
      >
        <SettingsIcon aria-hidden="true" />
      </Button>
      <Button
        id={`${prefix}-profile`}
        size="icon"
        variant="ghost"
        aria-label="Profile"
      >
        <UserIcon aria-hidden="true" />
      </Button>
    </div>
  );
}

const back = { action: "prev", label: "Back" } as const;
const next = { action: "next", label: "Next" } as const;
const finish = { action: "dismiss", label: "Finish" } as const;

/* 1. Product tour ----------------------------------------------------- */
function ProductTour() {
  const steps: TourStep[] = [
    {
      actions: [{ action: "next", label: "Start tour" }],
      description: "Let us show you around in under a minute.",
      id: "welcome",
      title: "Welcome",
      type: "dialog",
    },
    {
      actions: [back, next],
      description: "Create documents, folders and projects from here.",
      id: "new",
      target: target("t1-new"),
      title: "Create something",
      type: "tooltip",
    },
    {
      actions: [back, next],
      description: "Drag files anywhere or pick them from your computer.",
      id: "upload",
      target: target("t1-upload"),
      title: "Upload files",
      type: "tooltip",
    },
    {
      actions: [back, finish],
      description: "That is everything. You can restart the tour any time.",
      id: "done",
      title: "You are all set",
      type: "dialog",
    },
  ];
  const tour = useTour({ steps });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t1" />
      <div>
        <Button onClick={() => tour.start()} variant="outline">
          <SparklesIcon aria-hidden="true" />
          Start tour
        </Button>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

/* 2. Dialog-only onboarding ----------------------------------------- */
function Onboarding() {
  const steps: TourStep[] = [
    {
      actions: [
        { action: "next", label: "Get started" },
        { action: "skip", label: "Skip" },
      ],
      description: "Three quick things to know before you begin.",
      id: "a",
      title: "Welcome aboard",
      type: "dialog",
    },
    {
      actions: [back, next, { action: "skip", label: "Skip" }],
      description:
        "Everything lives in projects. Create one to start collaborating.",
      id: "b",
      title: "Projects",
      type: "dialog",
    },
    {
      actions: [back, next, { action: "skip", label: "Skip" }],
      description: "Invite teammates from the settings page at any time.",
      id: "c",
      title: "Teammates",
      type: "dialog",
    },
    {
      actions: [back, { action: "dismiss", label: "Let us go" }],
      description: "Press Escape or the cross whenever you want to leave.",
      id: "d",
      title: "Ready",
      type: "dialog",
    },
  ];
  const tour = useTour({ steps });
  return (
    <>
      <Button onClick={() => tour.start()} variant="outline">
        Start onboarding
      </Button>
      <Tour tour={tour} />
    </>
  );
}

/* 3. Placements ------------------------------------------------------ */
function Placements() {
  const steps: TourStep[] = (
    [
      ["top", "t3-search"],
      ["right", "t3-home"],
      ["bottom", "t3-new"],
      ["left", "t3-profile"],
    ] as const
  ).map(([placement, id], index, all) => ({
    actions:
      index === all.length - 1
        ? [back, finish]
        : index === 0
          ? [next]
          : [back, next],
    description: `This card sits ${placement} of its target.`,
    id: `p-${placement}`,
    placement,
    target: target(id),
    title: `Placement: ${placement}`,
    type: "tooltip" as const,
  }));
  const tour = useTour({ steps });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t3" />
      <div>
        <Button onClick={() => tour.start()} variant="outline">
          Show placements
        </Button>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

/* 4. Floating -------------------------------------------------------- */
function FloatingTour() {
  const steps: TourStep[] = [
    {
      actions: [next],
      description: "Floating steps sit in a corner and leave the page usable.",
      id: "f1",
      placement: "bottom-end",
      title: "A floating tip",
      type: "floating",
    },
    {
      actions: [back, finish],
      description: "No spotlight, no target: just guidance.",
      id: "f2",
      placement: "bottom-end",
      title: "Another tip",
      type: "floating",
    },
  ];
  const tour = useTour({ steps });
  return (
    <>
      <Button onClick={() => tour.start()} variant="outline">
        Show floating tips
      </Button>
      <Tour tour={tour} />
    </>
  );
}

/* 5. Controlled / jump ---------------------------------------------- */
function ControlledTour() {
  const [current, setCurrent] = useState<string | null>(null);
  const steps: TourStep[] = [
    {
      actions: [next],
      description: "Step one.",
      id: "one",
      target: target("t5-new"),
      title: "One",
      type: "tooltip",
    },
    {
      actions: [back, next],
      description: "Step two.",
      id: "two",
      target: target("t5-upload"),
      title: "Two",
      type: "tooltip",
    },
    {
      actions: [back, finish],
      description: "Step three.",
      id: "three",
      target: target("t5-alerts"),
      title: "Three",
      type: "tooltip",
    },
  ];
  const tour = useTour({
    onStepChange: (d) => setCurrent(d.stepId),
    steps,
  });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t5" />
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((s) => (
          <Button
            key={s.id}
            onClick={() => tour.start(s.id)}
            size="sm"
            variant="outline"
          >
            Start at {s.title}
          </Button>
        ))}
        <span className="text-muted-foreground text-sm">
          Current step:{" "}
          <code className="text-foreground">{current ?? "none"}</code>
        </span>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

/* 6. Modal behaviour ------------------------------------------------- */
function ModalTour() {
  const steps: TourStep[] = [
    {
      actions: [next],
      description:
        "Clicking outside does nothing and the page is blocked until you finish.",
      id: "m1",
      target: target("t6-new"),
      title: "Locked tour",
      type: "tooltip",
    },
    {
      actions: [back, finish],
      description: "Use the buttons to move on.",
      id: "m2",
      target: target("t6-upload"),
      title: "Last step",
      type: "tooltip",
    },
  ];
  const tour = useTour({
    closeOnEscape: false,
    closeOnInteractOutside: false,
    preventInteraction: true,
    steps,
  });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t6" />
      <div>
        <Button onClick={() => tour.start()} variant="outline">
          Start locked tour
        </Button>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

/* 7. Spotlight shape ------------------------------------------------- */
function SpotlightTour() {
  const steps: TourStep[] = [
    {
      actions: [next],
      description: "A rounder, roomier spotlight.",
      id: "s1",
      target: target("t7-search"),
      title: "Spotlight",
      type: "tooltip",
    },
    {
      actions: [back, finish],
      description: "The offset adds space around the target.",
      id: "s2",
      target: target("t7-new"),
      title: "Offset",
      type: "tooltip",
    },
  ];
  const tour = useTour({
    spotlightOffset: { x: 10, y: 10 },
    spotlightRadius: 16,
    steps,
  });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t7" />
      <div>
        <Button onClick={() => tour.start()} variant="outline">
          Start
        </Button>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

/* 8. No backdrop / no arrow ------------------------------------------ */
function LightTour() {
  const steps: TourStep[] = [
    {
      actions: [next],
      arrow: false,
      backdrop: false,
      description: "No dimming and no arrow; the page stays fully visible.",
      id: "l1",
      target: target("t8-alerts"),
      title: "Light touch",
      type: "tooltip",
    },
    {
      actions: [back, finish],
      arrow: false,
      backdrop: false,
      description: "Good for hints on a busy screen.",
      id: "l2",
      target: target("t8-settings"),
      title: "Hint",
      type: "tooltip",
    },
  ];
  const tour = useTour({ steps });
  return (
    <div className="flex flex-col gap-3">
      <Toolbar prefix="t8" />
      <div>
        <Button onClick={() => tour.start()} variant="outline">
          Show hints
        </Button>
      </div>
      <Tour tour={tour} />
    </div>
  );
}

function TourDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Tour</h1>
      <p className="mt-2 text-muted-foreground">
        Guided walkthroughs: dialog, tooltip and floating steps, with a
        spotlight on the element being explained. Create one with{" "}
        <code>useTour({"{ steps }"})</code>, open it with{" "}
        <code>tour.start()</code> and render{" "}
        <code>{"<Tour tour={tour} />"}</code>.
      </p>

      <Example
        id="product"
        note="Welcome dialog, two tooltip steps that highlight toolbar buttons, and a closing dialog."
        title="Product tour"
      >
        <ProductTour />
      </Example>
      <Example
        id="onboarding"
        note="Only dialogs, with a Skip action (action: skip) on every step."
        title="Onboarding dialogs"
      >
        <Onboarding />
      </Example>
      <Example
        id="placements"
        note="placement: top, right, bottom or left (also -start / -end)."
        title="Placements"
      >
        <Placements />
      </Example>
      <Example
        id="floating"
        note='type: "floating" pins the card to a corner and does not block the page.'
        title="Floating tips"
      >
        <FloatingTour />
      </Example>
      <Example
        id="controlled"
        note="tour.start(stepId) opens at any step; onStepChange reports where you are."
        title="Start at a step"
      >
        <ControlledTour />
      </Example>
      <Example
        id="locked"
        note="closeOnInteractOutside: false, closeOnEscape: false and preventInteraction: true make the tour modal."
        title="Modal tour"
      >
        <ModalTour />
      </Example>
      <Example
        id="spotlight"
        note="spotlightOffset and spotlightRadius shape the highlight."
        title="Spotlight shape"
      >
        <SpotlightTour />
      </Example>
      <Example
        id="light"
        note="Per step: backdrop: false and arrow: false."
        title="Hints without a backdrop"
      >
        <LightTour />
      </Example>
    </main>
  );
}
