import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("renders a textbox usable outside a Field", async () => {
    render(<Input aria-label="Email" type="email" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    await userEvent.type(input, "a@b.co");
    expect(input).toHaveValue("a@b.co");
    expect(input).toHaveAttribute("type", "email");
  });

  it("applies size classes to the control", () => {
    render(<Input aria-label="Small" size="sm" type="text" />);
    expect(screen.getByRole("textbox").className).toContain("h-7.5");
  });

  it("merges className onto the shell, not the input", () => {
    render(<Input aria-label="x" className="max-w-xs" type="text" />);
    const input = screen.getByRole("textbox");
    expect(input.parentElement?.className).toContain("max-w-xs");
    expect(input.className).not.toContain("max-w-xs");
  });

  it("is disabled when disabled", () => {
    render(<Input aria-label="x" disabled type="text" />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("drops the bordered shell when unstyled", () => {
    render(<Input aria-label="x" type="text" unstyled />);
    expect(
      screen.getByRole("textbox").parentElement?.className ?? "",
    ).not.toContain("border-input");
  });
});
