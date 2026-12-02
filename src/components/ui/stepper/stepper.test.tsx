import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Stepper,
  StepperCompleted,
  StepperContent,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPrev,
} from "./stepper";

function Demo(props: Partial<React.ComponentProps<typeof Stepper>> = {}) {
  return (
    <Stepper count={3} defaultStep={0} {...props}>
      <StepperList>
        <StepperItem description="Details" index={0} title="Account" />
        <StepperItem index={1} title="Plan" />
        <StepperItem index={2} title="Confirm" />
      </StepperList>
      <StepperContent index={0}>Account form</StepperContent>
      <StepperContent index={1}>Plan form</StepperContent>
      <StepperContent index={2}>Review</StepperContent>
      <StepperCompleted>All done</StepperCompleted>
      <StepperPrev>Back</StepperPrev>
      <StepperNext>Next</StepperNext>
    </Stepper>
  );
}

const indicators = (container: HTMLElement) =>
  [...container.querySelectorAll("[data-slot=stepper-indicator]")].map(
    (e) => e.textContent,
  );

describe("Stepper", () => {
  it("shows the first step's content and numbers the indicators", () => {
    const { container } = render(<Demo />);
    expect(screen.getByText("Account form")).toBeVisible();
    expect(screen.queryByText("Plan form")).not.toBeVisible();
    expect(indicators(container)).toEqual(["1", "2", "3"]);
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("Next advances, Back returns", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Plan form")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByText("Account form")).toBeVisible();
  });

  it("disables Back on the first step", () => {
    render(<Demo />);
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
  });

  it("replaces the number with a tick on completed steps", async () => {
    const { container } = render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    const done = container.querySelectorAll("[data-slot=stepper-indicator]")[0];
    expect(done?.querySelector("svg")).not.toBeNull();
    expect(indicators(container).slice(1)).toEqual(["2", "3"]);
  });

  it("shows the completed content after the last step", async () => {
    render(<Demo defaultStep={2} />);
    expect(screen.queryByText("All done")).not.toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("All done")).toBeVisible();
  });

  it("jumps by clicking a step unless linear", async () => {
    const { unmount } = render(<Demo />);
    await userEvent.click(screen.getByRole("tab", { name: /Confirm/ }));
    expect(screen.getByText("Review")).toBeVisible();
    unmount();
  });

  it("blocks jumping ahead when linear", async () => {
    render(<Demo linear />);
    await userEvent.click(screen.getByRole("tab", { name: /Confirm/ }));
    expect(screen.getByText("Account form")).toBeVisible();
  });

  it("is controllable and reports step changes", async () => {
    const onStepChange = vi.fn();
    render(<Demo onStepChange={onStepChange} step={1} />);
    expect(screen.getByText("Plan form")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onStepChange).toHaveBeenCalledWith(
      expect.objectContaining({ step: 2 }),
    );
  });

  it("draws a connector after every step except the last", () => {
    const { container } = render(<Demo />);
    expect(
      container.querySelectorAll("[data-slot=stepper-separator]"),
    ).toHaveLength(2);
  });

  it("supports the vertical orientation", () => {
    const { container } = render(<Demo orientation="vertical" />);
    expect(container.querySelector("[data-slot=stepper]")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
  });
});
