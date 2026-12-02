import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("accepts typing outside a Field", async () => {
    render(<Textarea aria-label="Message" />);
    const area = screen.getByRole("textbox", { name: "Message" });
    await userEvent.type(area, "hello");
    expect(area).toHaveValue("hello");
  });

  it("applies size classes", () => {
    render(<Textarea aria-label="Message" size="lg" />);
    expect(screen.getByRole("textbox").className).toContain("min-h-18.5");
  });

  it("is disabled when disabled", () => {
    render(<Textarea aria-label="Message" disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
