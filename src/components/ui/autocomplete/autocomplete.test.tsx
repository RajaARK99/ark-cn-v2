import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Autocomplete } from "./autocomplete";

const items = [
  { label: "Paris", value: "paris" },
  { label: "Berlin", value: "berlin" },
];

describe("Autocomplete", () => {
  it("has no chevron trigger", () => {
    render(<Autocomplete items={items} />);
    expect(
      screen.queryByRole("button", { name: "Toggle options" }),
    ).not.toBeInTheDocument();
  });

  it("suggests matches while typing", async () => {
    render(<Autocomplete items={items} />);
    await userEvent.type(screen.getByRole("combobox"), "par");
    expect(await screen.findByRole("option", { name: "Paris" })).toBeVisible();
    expect(screen.queryByRole("option", { name: "Berlin" })).toBeNull();
  });

  it("keeps free text that matches no suggestion", async () => {
    const onInputValueChange = vi.fn();
    render(
      <Autocomplete items={items} onInputValueChange={onInputValueChange} />,
    );
    // Ark drops characters when keys arrive faster than a frame; 60ms is still faster than most people type.
    const user = userEvent.setup({ delay: 60 });
    const input = screen.getByRole("combobox");
    await user.type(input, "Tokyo");
    await user.tab();
    expect(input).toHaveValue("Tokyo");
    expect(onInputValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ inputValue: "Tokyo" }),
    );
  });

  it("fills the input when a suggestion is chosen", async () => {
    render(<Autocomplete items={items} />);
    await userEvent.type(screen.getByRole("combobox"), "ber");
    await userEvent.click(
      await screen.findByRole("option", { name: "Berlin" }),
    );
    expect(screen.getByRole("combobox")).toHaveValue("Berlin");
  });
});
