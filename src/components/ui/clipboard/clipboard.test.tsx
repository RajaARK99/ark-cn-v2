import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CopyButton, CopyField } from "./clipboard";

function stubClipboard() {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  return writeText;
}

describe("CopyButton", () => {
  it("copies the value and switches its name to Copied", async () => {
    const writeText = stubClipboard();
    render(<CopyButton value="npm i ark-cn" />);
    await userEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith("npm i ark-cn");
    expect(
      await screen.findByRole("button", { name: "Copied" }),
    ).toBeInTheDocument();
  });

  it("reports the status change", async () => {
    stubClipboard();
    const onStatusChange = vi.fn();
    render(<CopyButton onStatusChange={onStatusChange} value="x" />);
    await userEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(onStatusChange).toHaveBeenCalledWith({ copied: true });
  });

  it("labels can be translated", () => {
    render(<CopyButton copyLabel="Copier" value="x" />);
    expect(screen.getByRole("button", { name: "Copier" })).toBeInTheDocument();
  });
});

describe("CopyField", () => {
  it("shows the value in a read-only field with a label", () => {
    render(<CopyField label="Share link" value="https://example.com/a" />);
    const input = screen.getByLabelText("Share link");
    expect(input).toHaveValue("https://example.com/a");
    expect(input).toHaveAttribute("readonly");
  });

  it("copies from the button inside the field", async () => {
    const writeText = stubClipboard();
    render(<CopyField label="Link" value="abc" />);
    await userEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith("abc");
  });
});
