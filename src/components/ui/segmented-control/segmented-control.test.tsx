import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "./segmented-control";

const options = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { disabled: true, label: "Month", value: "month" },
];

describe("SegmentedControl", () => {
  it("is a radio group with one radio per option", () => {
    render(
      <SegmentedControl
        aria-label="Range"
        defaultValue="day"
        options={options}
      />,
    );
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Day" })).toBeChecked();
  });

  it("selects on click and reports the value", async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        defaultValue="day"
        onValueChange={onValueChange}
        options={options}
      />,
    );
    await userEvent.click(screen.getByText("Week"));
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: "week" }),
    );
    expect(screen.getByRole("radio", { name: "Week" })).toBeChecked();
  });

  it("moves with the arrow keys", async () => {
    render(<SegmentedControl defaultValue="day" options={options} />);
    screen.getByRole("radio", { name: "Day" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Week" })).toBeChecked();
  });

  it("disabled options cannot be chosen", () => {
    render(<SegmentedControl options={options} />);
    expect(screen.getByRole("radio", { name: "Month" })).toBeDisabled();
  });

  it("shows a visible label", () => {
    render(<SegmentedControl label="View" options={options} />);
    expect(screen.getByText("View")).toBeInTheDocument();
  });

  it("has a sliding indicator and sizes", () => {
    const { container } = render(
      <SegmentedControl options={options} size="lg" />,
    );
    expect(
      container.querySelector("[data-slot=segmented-indicator]"),
    ).not.toBeNull();
    expect(container.querySelector("[data-part=item]")?.className).toContain(
      "h-9",
    );
  });
});
