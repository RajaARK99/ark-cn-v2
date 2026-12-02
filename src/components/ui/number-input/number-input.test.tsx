import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldLabel } from "../field";
import { NumberInput } from "./number-input";

describe("NumberInput", () => {
  it("renders a spinbutton with the default value", () => {
    render(<NumberInput aria-label="Qty" defaultValue="3" />);
    expect(screen.getByRole("spinbutton")).toHaveValue("3");
  });

  it("increments and decrements with the buttons", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue="3" onValueChange={onValueChange} />);
    const [decrement, increment] = screen.getAllByRole("button");
    await userEvent.click(increment as HTMLElement);
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("4"),
    );
    await userEvent.click(decrement as HTMLElement);
    await userEvent.click(decrement as HTMLElement);
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("2"),
    );
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: "2", valueAsNumber: 2 }),
    );
  });

  it("clamps to min and max", async () => {
    render(<NumberInput defaultValue="9" max={10} min={0} />);
    const increment = screen.getAllByRole("button")[1] as HTMLElement;
    await userEvent.click(increment);
    await userEvent.click(increment);
    expect(screen.getByRole("spinbutton")).toHaveValue("10");
  });

  it("steps with the arrow keys", async () => {
    render(<NumberInput defaultValue="5" step={5} />);
    await userEvent.click(screen.getByRole("spinbutton"));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("10"),
    );
  });

  it("is disabled when disabled", () => {
    render(<NumberInput aria-label="Qty" disabled />);
    expect(screen.getByRole("spinbutton")).toBeDisabled();
  });

  it("links to a Field label", () => {
    render(
      <Field>
        <FieldLabel>Quantity</FieldLabel>
        <NumberInput />
      </Field>,
    );
    expect(screen.getByLabelText("Quantity")).toBeInTheDocument();
  });
});
