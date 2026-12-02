import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Radio, RadioGroup } from "./radio-group";

function Demo(props: {
  onValueChange?: (d: { value: string | null }) => void;
}) {
  return (
    <RadioGroup aria-label="Plan" defaultValue="free" {...props}>
      <Radio value="free">Free</Radio>
      <Radio value="pro">Pro</Radio>
      <Radio disabled value="team">
        Team
      </Radio>
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  it("exposes a radiogroup with the default value checked", () => {
    render(<Demo />);
    expect(
      screen.getByRole("radiogroup", { name: "Plan" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Free" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Pro" })).not.toBeChecked();
  });

  it("selects on click and reports the change", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText("Pro"));
    expect(screen.getByRole("radio", { name: "Pro" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Free" })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: "pro" }),
    );
  });

  it("does not select disabled options", async () => {
    render(<Demo />);
    expect(screen.getByRole("radio", { name: "Team" })).toBeDisabled();
    await userEvent.click(screen.getByText("Team"));
    expect(screen.getByRole("radio", { name: "Team" })).not.toBeChecked();
  });
});
