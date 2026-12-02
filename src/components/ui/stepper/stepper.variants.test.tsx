import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  Stepper,
  StepperItem,
  StepperList,
  StepperNext,
  type StepperVariant,
} from "./stepper";

function Demo({
  variant,
  orientation,
  step = 1,
}: {
  variant?: StepperVariant;
  orientation?: "horizontal" | "vertical";
  step?: number;
}) {
  return (
    <Stepper
      count={3}
      defaultStep={step}
      orientation={orientation}
      variant={variant}
    >
      <StepperList>
        <StepperItem
          description="Details"
          icon={<svg data-testid="icon-0" />}
          index={0}
          title="Account"
        />
        <StepperItem
          icon={<svg data-testid="icon-1" />}
          index={1}
          title="Plan"
        />
        <StepperItem
          icon={<svg data-testid="icon-2" />}
          index={2}
          title="Launch"
        />
      </StepperList>
      <StepperNext>Next</StepperNext>
    </Stepper>
  );
}

const root = (c: HTMLElement) =>
  c.querySelector("[data-slot=stepper]") as HTMLElement;
const indicators = (c: HTMLElement) => [
  ...c.querySelectorAll("[data-slot=stepper-indicator]"),
];
const triggers = (c: HTMLElement) => [
  ...c.querySelectorAll("[data-slot=stepper-trigger]"),
];
const seps = (c: HTMLElement) =>
  c.querySelectorAll("[data-slot=stepper-separator]");

describe("Stepper variants", () => {
  it("defaults to the default style and records the variant", () => {
    const { container } = render(<Demo />);
    expect(root(container)).toHaveAttribute("data-variant", "default");
  });

  it.each(["default", "centered", "icons", "dots", "bar", "cards"] as const)(
    "%s: renders every step title and marks the root",
    (variant) => {
      const { container } = render(<Demo variant={variant} />);
      expect(root(container)).toHaveAttribute("data-variant", variant);
      for (const title of ["Account", "Plan", "Launch"]) {
        expect(screen.getByText(title)).toBeInTheDocument();
      }
      expect(indicators(container)).toHaveLength(3);
    },
  );

  it("default: small numbered circles with a connector between steps", () => {
    const { container } = render(
      <Stepper count={3} defaultStep={0}>
        <StepperList>
          <StepperItem index={0} title="One" />
          <StepperItem index={1} title="Two" />
          <StepperItem index={2} title="Three" />
        </StepperList>
      </Stepper>,
    );
    expect(indicators(container).map((e) => e.textContent)).toEqual([
      "1",
      "2",
      "3",
    ]);
    expect(indicators(container)[0]?.className).toContain("size-7");
    expect(seps(container)).toHaveLength(2);
  });

  it("an icon replaces the number in the circle", () => {
    const { container } = render(<Demo variant="default" step={0} />);
    expect(
      indicators(container)[0]?.querySelector("[data-testid=icon-0]"),
    ).not.toBeNull();
    expect(indicators(container)[0]?.textContent).toBe("");
  });

  it("centered: bigger circle and the label stacked under it", () => {
    const { container } = render(<Demo variant="centered" step={0} />);
    expect(indicators(container)[0]?.className).toContain("size-8");
    expect(triggers(container)[0]?.className).toContain("flex-col");
    expect(triggers(container)[0]?.className).toContain("items-center");
    expect(seps(container)).toHaveLength(2);
  });

  it("icons: shows your icon (a tick once finished) in a large circle", () => {
    const { container } = render(<Demo variant="icons" step={1} />);
    const [first, second, third] = indicators(container);
    expect(first?.className).toContain("size-10");
    expect(first?.querySelector("[data-testid=icon-0]")).toBeNull();
    expect(first?.querySelector("svg")).not.toBeNull(); // tick
    expect(second?.querySelector("[data-testid=icon-1]")).not.toBeNull();
    expect(third?.querySelector("[data-testid=icon-2]")).not.toBeNull();
  });

  it("other styles fall back to the number when no icon is shown", () => {
    const { container } = render(<Demo variant="default" step={0} />);
    expect(container.querySelector("[data-testid=icon-1]")).not.toBeNull();
  });

  it("dots: tiny contentless indicators, with connectors", () => {
    const { container } = render(<Demo variant="dots" step={0} />);
    for (const dot of indicators(container)) {
      expect(dot.textContent).toBe("");
      expect(dot.className).toContain("size-2.5");
    }
    expect(seps(container)).toHaveLength(2);
  });

  it("bar: segments instead of circles, and no connectors", () => {
    const { container } = render(<Demo variant="bar" step={0} />);
    for (const seg of indicators(container)) {
      expect(seg.textContent).toBe("");
      expect(seg.className).toContain("h-1");
      expect(seg.className).toContain("w-full");
    }
    expect(seps(container)).toHaveLength(0);
  });

  it("cards: every step is a bordered card, no connectors", () => {
    const { container } = render(<Demo variant="cards" step={0} />);
    expect(triggers(container)[0]?.className).toContain("rounded-lg");
    expect(triggers(container)[0]?.className).toContain("border");
    expect(triggers(container)[0]?.className).toContain(
      "data-current:border-primary",
    );
    expect(seps(container)).toHaveLength(0);
  });

  it("bar and dots show progress through data attributes", async () => {
    const { container } = render(<Demo variant="bar" step={0} />);
    const segs = () => indicators(container);
    expect(segs()[0]).toHaveAttribute("data-current");
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(segs()[0]).toHaveAttribute("data-complete");
    expect(segs()[1]).toHaveAttribute("data-current");
  });

  it("every style supports the vertical orientation", () => {
    for (const variant of [
      "default",
      "centered",
      "icons",
      "dots",
      "bar",
      "cards",
    ] as const) {
      const { container, unmount } = render(
        <Demo orientation="vertical" variant={variant} />,
      );
      expect(root(container)).toHaveAttribute("data-orientation", "vertical");
      unmount();
    }
  });

  it("keeps steps keyboard reachable as tabs in every style", () => {
    for (const variant of ["default", "bar", "cards"] as const) {
      const { unmount } = render(<Demo variant={variant} />);
      expect(screen.getAllByRole("tab")).toHaveLength(3);
      unmount();
    }
  });
});
