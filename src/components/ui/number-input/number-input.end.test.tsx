import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { NumberInput } from "./number-input";

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot=number-input-${name}]`) as HTMLElement;

describe("NumberInput controls=end", () => {
  it("stacks increment and decrement in one column at the end", () => {
    const { container } = render(<NumberInput controls="end" />);
    const stepper = slot(container, "stepper");
    expect(stepper.querySelectorAll("button")).toHaveLength(2);
    expect(container.querySelectorAll("button")).toHaveLength(2);
  });

  it("increments and decrements with the stacked buttons", async () => {
    const { container } = render(
      <NumberInput controls="end" defaultValue="5" />,
    );
    await userEvent.click(slot(container, "increment"));
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("6"),
    );
    await userEvent.click(slot(container, "decrement"));
    await userEvent.click(slot(container, "decrement"));
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("4"),
    );
  });

  it("aligns the value to the start instead of centring it", () => {
    render(<NumberInput controls="end" />);
    expect(screen.getByRole("spinbutton").className).not.toContain(
      "text-center",
    );
  });

  it("centres the value in the default between layout", () => {
    const { container } = render(<NumberInput />);
    expect(screen.getByRole("spinbutton").className).toContain("text-center");
    expect(slot(container, "stepper")).toBeNull();
  });

  it("still steps with the keyboard and clamps to max", async () => {
    render(<NumberInput controls="end" defaultValue="9" max={10} />);
    await userEvent.click(screen.getByRole("spinbutton"));
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await waitFor(() =>
      expect(screen.getByRole("spinbutton")).toHaveValue("10"),
    );
  });

  it("is disabled when disabled", () => {
    render(<NumberInput controls="end" disabled />);
    expect(screen.getByRole("spinbutton")).toBeDisabled();
  });
});
