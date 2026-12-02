import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Slider } from "./slider";

const markers = (container: HTMLElement) =>
  container.querySelectorAll("[data-slot=slider-marker]");

describe("Slider markers and orientation", () => {
  it("renders one mark per step", () => {
    const { container } = render(
      <Slider aria-label={["x"]} defaultValue={[2]} max={4} showMarkers />,
    );
    expect(markers(container)).toHaveLength(5);
  });

  it("puts a tick on every step, so a larger step means fewer ticks", () => {
    const { container } = render(
      <Slider
        aria-label={["x"]}
        defaultValue={[0]}
        markerLabels={["0GB", "25GB", "50GB", "75GB", "100GB"]}
        showMarkers
        step={25}
      />,
    );
    expect(markers(container)).toHaveLength(5);
    expect(screen.getByText("75GB")).toBeInTheDocument();
  });

  it("labels every Nth tick with markerInterval", () => {
    const { container } = render(
      <Slider
        aria-label={["x"]}
        defaultValue={[0]}
        markerInterval={2}
        max={4}
        showMarkers
      />,
    );
    expect(markers(container)).toHaveLength(5);
    for (const label of ["0", "2", "4"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    for (const label of ["1", "3"]) {
      expect(screen.queryByText(label)).not.toBeInTheDocument();
    }
  });

  it("draws no markers by default", () => {
    const { container } = render(
      <Slider aria-label={["x"]} defaultValue={[2]} />,
    );
    expect(markers(container)).toHaveLength(0);
  });

  it("draws no markers when vertical", () => {
    const { container } = render(
      <Slider
        aria-label={["x"]}
        defaultValue={[2]}
        orientation="vertical"
        showMarkers
      />,
    );
    expect(markers(container)).toHaveLength(0);
  });

  it("supports the vertical orientation", () => {
    render(
      <Slider aria-label={["x"]} defaultValue={[40]} orientation="vertical" />,
    );
    expect(screen.getByRole("slider", { hidden: true })).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("gives the filled range an explicit cross-axis size so it is visible", () => {
    const { container } = render(
      <Slider aria-label={["x"]} defaultValue={[40]} />,
    );
    const range = container.querySelector("[data-slot=slider-range]");
    expect(range?.className).toContain("data-[orientation=horizontal]:h-full");
    expect(range?.className).toContain("bg-primary");
  });

  it("uses pointer cursors on the track and grab cursors on the thumb", () => {
    const { container } = render(
      <Slider aria-label={["x"]} defaultValue={[40]} />,
    );
    expect(
      container.querySelector("[data-slot=slider-control]")?.className,
    ).toContain("cursor-pointer");
    const thumb = container.querySelector("[data-slot=slider-thumb]");
    expect(thumb?.className).toContain("cursor-grab");
    expect(thumb?.className).toContain("data-dragging:cursor-grabbing");
  });

  it("ignores the keyboard when disabled", async () => {
    render(<Slider aria-label={["x"]} defaultValue={[40]} disabled />);
    const thumb = screen.getByRole("slider", { hidden: true });
    thumb.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuenow", "40");
  });
});
