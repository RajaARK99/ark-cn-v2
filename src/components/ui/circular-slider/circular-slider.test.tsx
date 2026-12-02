import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CircularSlider, CircularSliderValue } from "./circular-slider";

const thumb = () => document.querySelector("[data-part=thumb]") as HTMLElement;
const ticks = () => document.querySelectorAll("[data-part=marker]");

describe("CircularSlider", () => {
  it("renders a labelled slider thumb with the angle", () => {
    render(<CircularSlider defaultValue={90} label="Rotation" />);
    expect(screen.getByText("Rotation")).toBeInTheDocument();
    expect(thumb()).toHaveAttribute("role", "slider");
    expect(thumb()).toHaveAttribute("aria-valuenow", "90");
  });

  it("shows the value with prefix and suffix", () => {
    render(
      <CircularSlider defaultValue={45} label="A">
        <CircularSliderValue prefix="~" />
      </CircularSlider>,
    );
    expect(screen.getByText("~45°")).toBeInTheDocument();
  });

  it("the filled arc follows the value", () => {
    const { container } = render(
      <CircularSlider defaultValue={180} label="A" size={100} thickness={10} />,
    );
    const arc = container.querySelectorAll("circle")[1] as SVGCircleElement;
    const c = 2 * Math.PI * 45;
    expect(Number(arc.getAttribute("stroke-dashoffset"))).toBeCloseTo(c / 2, 1);
  });

  it("arrow keys step the angle and report it", async () => {
    const onValueChange = vi.fn();
    render(
      <CircularSlider
        defaultValue={90}
        label="A"
        onValueChange={onValueChange}
        step={15}
      />,
    );
    thumb().focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: 105 }),
    );
  });

  it("is controllable", () => {
    render(<CircularSlider label="A" value={180} />);
    expect(thumb()).toHaveAttribute("aria-valuenow", "180");
  });

  it("markers: none, clock face, custom and at steps", () => {
    const none = render(<CircularSlider label="A" />);
    expect(ticks()).toHaveLength(0);
    none.unmount();
    const clock = render(<CircularSlider label="A" markers />);
    expect(ticks()).toHaveLength(12);
    clock.unmount();
    const custom = render(<CircularSlider label="A" markers={[0, 90, 180]} />);
    expect(ticks()).toHaveLength(3);
    custom.unmount();
    render(<CircularSlider label="A" markersAtSteps step={45} />);
    expect(ticks()).toHaveLength(8);
  });

  it("size and thickness shape the ring", () => {
    const { container } = render(
      <CircularSlider label="A" size={200} thickness={12} />,
    );
    expect(container.querySelector("[data-part=control]")).toHaveStyle({
      height: "200px",
      width: "200px",
    });
    expect(
      container.querySelector("circle")?.getAttribute("stroke-width"),
    ).toBe("12");
  });

  it("disabled sliders ignore the keyboard", async () => {
    const onValueChange = vi.fn();
    render(
      <CircularSlider
        defaultValue={90}
        disabled
        label="A"
        onValueChange={onValueChange}
      />,
    );
    thumb().focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
