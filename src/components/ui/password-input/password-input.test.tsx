import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Field, FieldLabel } from "../field";
import { PasswordInput } from "./password-input";

describe("PasswordInput", () => {
  it("masks by default and reveals with the toggle", async () => {
    const { container } = render(
      <PasswordInput inputProps={{ "aria-label": "Password" }} />,
    );
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input).toHaveAttribute("type", "password");
    await userEvent.click(screen.getByRole("button"));
    expect(input).toHaveAttribute("type", "text");
    await userEvent.click(screen.getByRole("button"));
    expect(input).toHaveAttribute("type", "password");
  });

  it("gives the toggle an accessible name that tracks the state", async () => {
    render(<PasswordInput inputProps={{ "aria-label": "Password" }} />);
    const toggle = screen.getByRole("button");
    const hiddenName = toggle.getAttribute("aria-label");
    expect(hiddenName).toBeTruthy();
    await userEvent.click(toggle);
    expect(toggle.getAttribute("aria-label")).not.toBe(hiddenName);
  });

  it("links to a Field label", () => {
    render(
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput />
      </Field>,
    );
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });
});
