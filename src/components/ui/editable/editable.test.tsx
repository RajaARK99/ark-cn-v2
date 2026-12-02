import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

// Ark drops characters typed too fast, so type with a small delay.
const slow = () => userEvent.setup({ delay: 40 });

import { Editable } from "./editable";

describe("Editable", () => {
  it("shows the value as text and the placeholder when empty", () => {
    const { rerender } = render(
      <Editable defaultValue="Hello" label="Title" />,
    );
    expect(screen.getByText("Hello")).toBeInTheDocument();
    rerender(<Editable key="empty" label="Title" placeholder="Add a title" />);
    expect(screen.getByText("Add a title")).toBeInTheDocument();
  });

  it("clicking the text edits it and Enter saves", async () => {
    const onValueCommit = vi.fn();
    render(
      <Editable
        activationMode="click"
        defaultValue="Hello"
        label="Title"
        onValueCommit={onValueCommit}
      />,
    );
    await userEvent.click(screen.getByText("Hello"));
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await slow().type(input, "World{Enter}");
    expect(onValueCommit).toHaveBeenCalledWith(
      expect.objectContaining({ value: "World" }),
    );
    expect(screen.getByText("World")).toBeInTheDocument();
  });

  it("Escape cancels the edit", async () => {
    render(
      <Editable activationMode="click" defaultValue="Hello" label="Title" />,
    );
    await userEvent.click(screen.getByText("Hello"));
    await slow().type(screen.getByRole("textbox"), " there{Escape}");
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("buttons: edit, save and cancel", async () => {
    render(<Editable defaultValue="Hello" label="Title" showButtons />);
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    await slow().type(screen.getByRole("textbox"), "!");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByText("Hello!")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    await slow().type(screen.getByRole("textbox"), "?");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByText("Hello!")).toBeInTheDocument();
  });

  it("multiline uses a textarea", async () => {
    render(
      <Editable
        activationMode="click"
        defaultValue="Line"
        label="Notes"
        multiline
      />,
    );
    await userEvent.click(
      document.querySelector("[data-part=preview]") as HTMLElement,
    );
    expect(screen.getByRole("textbox").tagName).toBe("TEXTAREA");
  });

  it("disabled cannot be edited", async () => {
    render(
      <Editable
        activationMode="click"
        defaultValue="Hello"
        disabled
        label="T"
      />,
    );
    await userEvent.click(screen.getByText("Hello"));
    expect(screen.getByText("Hello")).toBeVisible();
  });
});
