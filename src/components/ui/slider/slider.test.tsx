import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Slider } from "./slider";

// Ark keeps thumbs `visibility:hidden` until measured; jsdom has no layout, so query hidden.
describe("Slider", () => {
  it("renders one thumb for a single value", () => {
    render(<Slider aria-label={["Volume"]} defaultValue={[40]} />);
    const thumbs = screen.getAllByRole("slider", { hidden: true });
    expect(thumbs).toHaveLength(1);
    expect(thumbs[0]).toHaveAttribute("aria-valuenow", "40");
  });

  it("renders two thumbs for a range", () => {
    render(<Slider aria-label={["Min", "Max"]} defaultValue={[20, 80]} />);
    expect(screen.getAllByRole("slider", { hidden: true })).toHaveLength(2);
  });

  it("changes with the keyboard and reports it", async () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label={["Volume"]}
        defaultValue={[40]}
        onValueChange={onValueChange}
        step={5}
      />,
    );
    const thumb = screen.getByRole("slider", { hidden: true });
    thumb.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuenow", "45");
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: [45] }),
    );
  });

  it("shows the label and value text", () => {
    render(<Slider defaultValue={[30]} label="Brightness" showValue />);
    expect(screen.getByText("Brightness")).toBeInTheDocument();
    expect(screen.getByText("30")).toBeInTheDocument();
  });

  it("respects min and max", async () => {
    render(
      <Slider aria-label={["x"]} defaultValue={[100]} max={100} min={0} />,
    );
    const thumb = screen.getByRole("slider", { hidden: true });
    thumb.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuenow", "100");
  });
});
