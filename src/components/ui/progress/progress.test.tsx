import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress, ProgressCircle } from "./progress";

describe("Progress", () => {
  it("is a progressbar with its value, min and max", () => {
    render(<Progress aria-label="Upload" value={40} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  it("names itself from the visible label", () => {
    render(<Progress label="Uploading" value={10} />);
    expect(
      screen.getByRole("progressbar", { name: "Uploading" }),
    ).toBeInTheDocument();
  });

  it("shows the percentage with showValue", () => {
    render(<Progress label="Uploading" showValue value={65} />);
    expect(screen.getByText("65%")).toBeInTheDocument();
  });

  it("honours a custom max", () => {
    render(<Progress aria-label="Steps" max={10} showValue value={5} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuemax",
      "10",
    );
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("is indeterminate when value is null: no valuenow, sliding range", () => {
    const { container } = render(
      <Progress aria-label="Loading" value={null} />,
    );
    const bar = screen.getByRole("progressbar");
    expect(bar).not.toHaveAttribute("aria-valuenow");
    const range = container.querySelector("[data-slot=progress-range]");
    expect(range).toHaveAttribute("data-state", "indeterminate");
    expect(range?.className).toContain(
      "data-[state=indeterminate]:animate-progress-indeterminate",
    );
  });

  it.each([
    ["sm", "h-1"],
    ["default", "h-2"],
    ["lg", "h-3"],
  ] as const)("size %s sets the track height", (size, cls) => {
    const { container } = render(
      <Progress aria-label="x" size={size} value={10} />,
    );
    expect(
      container.querySelector("[data-slot=progress-track]")?.className,
    ).toContain(cls);
  });

  it.each([
    ["success", "bg-success"],
    ["warning", "bg-warning"],
    ["error", "bg-destructive"],
    ["info", "bg-info"],
  ] as const)("tone %s colours the range", (tone, cls) => {
    const { container } = render(
      <Progress aria-label="x" tone={tone} value={10} />,
    );
    expect(
      container.querySelector("[data-slot=progress-range]")?.className,
    ).toContain(cls);
  });

  it("marks completion", () => {
    const { container } = render(<Progress aria-label="x" value={100} />);
    expect(
      container.querySelector("[data-slot=progress-range]"),
    ).toHaveAttribute("data-state", "complete");
  });
});

describe("ProgressCircle", () => {
  it("is a progressbar with a value", () => {
    render(<ProgressCircle aria-label="Done" value={25} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "25",
    );
  });

  it("shows the percentage in the middle with showValue", () => {
    render(<ProgressCircle aria-label="Done" showValue value={70} />);
    expect(screen.getByText("70%")).toBeInTheDocument();
  });

  it("sets the size and thickness through CSS variables", () => {
    const { container } = render(
      <ProgressCircle aria-label="x" size={72} thickness={6} value={10} />,
    );
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("style")).toContain("--size: 72px");
    expect(svg?.getAttribute("style")).toContain("--thickness: 6px");
  });

  it("spins a quarter arc while indeterminate", () => {
    const { container } = render(
      <ProgressCircle aria-label="Loading" value={null} />,
    );
    expect(screen.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow",
    );
    expect(container.querySelector("svg")?.getAttribute("class")).toContain(
      "animate-spin",
    );
    expect(
      container.querySelector("circle:last-of-type")?.getAttribute("style"),
    ).toContain("stroke-dasharray");
  });

  it.each([
    ["success", "stroke-success"],
    ["error", "stroke-destructive"],
  ] as const)("tone %s colours the ring", (tone, cls) => {
    const { container } = render(
      <ProgressCircle aria-label="x" tone={tone} value={50} />,
    );
    expect(
      container.querySelector("circle:last-of-type")?.getAttribute("class"),
    ).toContain(cls);
  });
});
