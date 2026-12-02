import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Field } from "../field";
import { Checkbox, CheckboxGroup } from "./checkbox";

describe("Checkbox", () => {
  it("is labelled by its children and toggles on click", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox onCheckedChange={onCheckedChange}>Accept terms</Checkbox>);
    const box = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(box).not.toBeChecked();
    await userEvent.click(screen.getByText("Accept terms"));
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith({ checked: true });
  });

  it("toggles with the keyboard", async () => {
    render(<Checkbox>Opt in</Checkbox>);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox", { name: "Opt in" })).toBeChecked();
  });

  it("supports defaultChecked and disabled", async () => {
    render(
      <Checkbox defaultChecked disabled>
        Locked
      </Checkbox>,
    );
    const box = screen.getByRole("checkbox", { name: "Locked" });
    expect(box).toBeChecked();
    expect(box).toBeDisabled();
    await userEvent.click(screen.getByText("Locked"));
    expect(box).toBeChecked();
  });

  it("renders the indeterminate state", () => {
    render(<Checkbox checked="indeterminate">Some</Checkbox>);
    expect(
      screen.getByRole("checkbox", { name: "Some" }),
    ).toBePartiallyChecked();
  });

  it("inherits disabled from Field", () => {
    render(
      <Field disabled>
        <Checkbox>Enabled</Checkbox>
      </Field>,
    );
    expect(screen.getByRole("checkbox", { name: "Enabled" })).toBeDisabled();
  });
});

describe("CheckboxGroup", () => {
  it("tracks selected values", async () => {
    const onValueChange = vi.fn();
    render(
      <CheckboxGroup onValueChange={onValueChange}>
        <Checkbox value="a">A</Checkbox>
        <Checkbox value="b">B</Checkbox>
      </CheckboxGroup>,
    );
    await userEvent.click(screen.getByText("A"));
    await userEvent.click(screen.getByText("B"));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
  });
});
