import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Combobox, type ComboboxItem } from "./combobox";

const items: ComboboxItem[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { disabled: true, label: "Cherry", value: "cherry" },
];

describe("Combobox", () => {
  it("renders a combobox with a placeholder", () => {
    render(<Combobox items={items} placeholder="Search fruit" />);
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "placeholder",
      "Search fruit",
    );
  });

  it("filters the list as you type", async () => {
    render(<Combobox items={items} />);
    await userEvent.type(screen.getByRole("combobox"), "ban");
    expect(await screen.findByRole("option", { name: "Banana" })).toBeVisible();
    expect(screen.queryByRole("option", { name: "Apple" })).toBeNull();
  });

  it("shows the empty state when nothing matches", async () => {
    render(<Combobox emptyText="Nothing here" items={items} />);
    await userEvent.type(screen.getByRole("combobox"), "zzz");
    expect(await screen.findByText("Nothing here")).toBeInTheDocument();
  });

  it("selects an option and reports the value", async () => {
    const onValueChange = vi.fn();
    render(<Combobox items={items} onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("combobox"), "app");
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["apple"] }),
    );
    expect(screen.getByRole("combobox")).toHaveValue("Apple");
  });

  it("shows the full list again after selecting", async () => {
    render(<Combobox items={items} />);
    await userEvent.type(screen.getByRole("combobox"), "app");
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.click(
      screen.getByRole("button", { name: "Toggle options" }),
    );
    expect(await screen.findByRole("option", { name: "Banana" })).toBeVisible();
  });

  it("uses custom accessible names for the icon buttons", () => {
    render(
      <Combobox
        clearLabel="Reset"
        defaultValue={["apple"]}
        items={items}
        triggerLabel="Open"
      />,
    );
    expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });
});
