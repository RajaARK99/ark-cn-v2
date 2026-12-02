import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { OTPInput } from "./otp-input";

const cells = () => screen.getAllByRole("textbox") as HTMLInputElement[];

describe("OTPInput grouped variant", () => {
  it("renders cells in groups with one separator between", () => {
    const { container } = render(
      <OTPInput groupSize={3} length={6} variant="grouped" />,
    );
    expect(
      container.querySelectorAll("[data-slot=otp-input-group]"),
    ).toHaveLength(2);
    expect(
      container.querySelectorAll("[data-slot=otp-input-separator]"),
    ).toHaveLength(1);
    expect(cells()).toHaveLength(6);
  });

  it("joins the cells: first is rounded, the rest overlap their border", () => {
    render(<OTPInput length={4} variant="grouped" />);
    expect(cells()[0]?.className).toContain("first:rounded-s-lg");
    expect(cells()[1]?.className).toContain("not-first:-ms-px");
  });

  it("keeps separated cells as individual boxes", () => {
    render(<OTPInput length={4} />);
    expect(cells()[1]?.className).not.toContain("-ms-px");
    expect(cells()[1]?.className).toContain("rounded-lg");
  });

  it("types, pastes and completes like the separated variant", async () => {
    const onValueComplete = vi.fn();
    render(
      <OTPInput
        groupSize={2}
        length={4}
        onValueComplete={onValueComplete}
        variant="grouped"
      />,
    );
    await userEvent.click(cells()[0] as HTMLElement);
    await userEvent.paste("4821");
    await waitFor(() =>
      expect(
        cells()
          .map((c) => c.value)
          .join(""),
      ).toBe("4821"),
    );
    expect(onValueComplete).toHaveBeenCalledWith(
      expect.objectContaining({ valueAsString: "4821" }),
    );
  });

  it("rejects a pasted code with characters the type does not allow", async () => {
    render(<OTPInput length={4} type="numeric" variant="grouped" />);
    await userEvent.click(cells()[0] as HTMLElement);
    await userEvent.paste("ab12");
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(
      cells()
        .map((c) => c.value)
        .join(""),
    ).toBe("");
  });

  it("splits an uneven length into a shorter last group", () => {
    const { container } = render(
      <OTPInput groupSize={4} length={6} variant="grouped" />,
    );
    const groups = container.querySelectorAll("[data-slot=otp-input-group]");
    expect(groups[0]?.children).toHaveLength(4);
    expect(groups[1]?.children).toHaveLength(2);
  });

  // Character filtering runs in React's onBeforeInput, which user-event does not
  // trigger in jsdom, so we assert the configuration that drives it instead.
  it("uses the numeric keypad for numeric codes", () => {
    render(<OTPInput length={4} variant="grouped" />);
    expect(cells()[0]).toHaveAttribute("inputmode", "numeric");
    expect(cells()[0]).toHaveAttribute("autocomplete", "one-time-code");
  });

  it("uses the text keyboard for alphanumeric codes", () => {
    render(<OTPInput length={4} type="alphanumeric" variant="grouped" />);
    expect(cells()[0]).toHaveAttribute("inputmode", "text");
    expect(cells()[0]).not.toHaveAttribute("autocomplete", "one-time-code");
  });

  it("disables every cell when disabled", () => {
    render(<OTPInput disabled length={3} variant="grouped" />);
    for (const cell of cells()) expect(cell).toBeDisabled();
  });
});
