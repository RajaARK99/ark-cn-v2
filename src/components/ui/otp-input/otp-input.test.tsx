import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { OTPInput } from "./otp-input";

describe("OTPInput", () => {
  it("renders `length` cells", () => {
    render(<OTPInput length={4} />);
    expect(screen.getAllByRole("textbox")).toHaveLength(4);
  });

  it("moves focus forward while typing and reports completion", async () => {
    const onValueComplete = vi.fn();
    render(<OTPInput length={4} onValueComplete={onValueComplete} />);
    const cells = screen.getAllByRole("textbox");
    await userEvent.click(cells[0] as HTMLElement);
    await userEvent.keyboard("1234");
    expect(cells.map((c) => (c as HTMLInputElement).value)).toEqual([
      "1",
      "2",
      "3",
      "4",
    ]);
    expect(onValueComplete).toHaveBeenCalledWith(
      expect.objectContaining({ valueAsString: "1234" }),
    );
  });

  it("fills all cells when a code is pasted", async () => {
    render(<OTPInput length={6} />);
    await userEvent.click(screen.getAllByRole("textbox")[0] as HTMLElement);
    await userEvent.paste("987654");
    await waitFor(() => {
      const values = screen
        .getAllByRole("textbox")
        .map((c) => (c as HTMLInputElement).value);
      expect(values.join("")).toBe("987654");
    });
  });

  it("draws separators between groups", () => {
    const { container } = render(<OTPInput groupSize={3} length={6} />);
    expect(
      container.querySelectorAll("[data-slot=otp-input-separator]"),
    ).toHaveLength(1);
  });

  it("disables every cell when disabled", () => {
    render(<OTPInput disabled length={3} />);
    for (const cell of screen.getAllByRole("textbox")) {
      expect(cell).toBeDisabled();
    }
  });
});
