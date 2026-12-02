import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Combobox, type ComboboxItem } from "./combobox";

const countries: ComboboxItem[] = [
  { label: "France", value: "fr" },
  { label: "Germany", value: "de" },
  { label: "Japan", value: "jp" },
  { label: "United Kingdom", value: "gb" },
  { label: "United States", value: "us" },
];

const typing = userEvent.setup({ delay: 60 });
const trigger = () =>
  screen.getByRole("button", {
    name: /Select country|France|United|Germany|Japan/,
  });
const openPopup = async () => {
  await userEvent.click(trigger());
  return screen.findByRole("dialog");
};

describe("Combobox trigger=button (input inside popup)", () => {
  it("shows a select-like button with the placeholder, not a text input", () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Select country" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("is named by its visible text, not Ark's default 'Toggle suggestions'", () => {
    render(
      <Combobox
        defaultValue={["fr"]}
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    expect(screen.getByRole("button", { name: "France" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /toggle suggestions/i }),
    ).not.toBeInTheDocument();
  });

  it("opens a dialog with a search field inside, focused, and a listbox of options", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        searchPlaceholder="e.g. United Kingdom"
        trigger="button"
      />,
    );
    const dialog = await openPopup();
    expect(dialog).toHaveAccessibleName("Select country");
    const search = screen.getByPlaceholderText("e.g. United Kingdom");
    expect(dialog.contains(search)).toBe(true);
    await waitFor(() => expect(search).toHaveFocus());
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(5);
  });

  it("filters the list as you type in the popup", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await typing.type(screen.getByRole("combobox"), "unit");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
      "United Kingdom",
      "United States",
    ]);
  });

  it("shows the empty message when nothing matches", async () => {
    render(
      <Combobox
        emptyText="No countries found."
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await typing.type(screen.getByRole("combobox"), "zzz");
    expect(await screen.findByText("No countries found.")).toBeInTheDocument();
  });

  it("picking an option closes the popup and shows it on the button", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        items={countries}
        onValueChange={onValueChange}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await userEvent.click(screen.getByRole("option", { name: "Japan" }));
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["jp"] }),
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByRole("button", { name: "Japan" })).toBeInTheDocument();
  });

  it("starts every open with an empty search and the full list", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await typing.type(screen.getByRole("combobox"), "jap");
    await userEvent.click(screen.getByRole("option", { name: "Japan" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await openPopup();
    expect(screen.getByRole("combobox")).toHaveValue("");
    expect(screen.getAllByRole("option")).toHaveLength(5);
  });

  it("highlights the first match while typing so Enter picks it", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        items={countries}
        onValueChange={onValueChange}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await typing.type(screen.getByRole("combobox"), "ger{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["de"] }),
    );
  });

  it("clears the search and resets the list when closed with Escape", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await typing.type(screen.getByRole("combobox"), "jap");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await openPopup();
    expect(screen.getByRole("combobox")).toHaveValue("");
  });

  it("returns focus to the button after Escape", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await openPopup();
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Select country" }),
      ).toHaveFocus(),
    );
  });

  it("is a tab stop and opens with ArrowDown and with Enter on the focused button", async () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Select country" }),
      ).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("with multiple: stays open, adds picks and summarises them as 'first (+N more)'", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        defaultValue={["fr"]}
        items={countries}
        multiple
        onValueChange={onValueChange}
        placeholder="Select countries"
        trigger="button"
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "France" }));
    await screen.findByRole("dialog");
    await userEvent.click(screen.getByRole("option", { name: "Japan" }));
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["fr", "jp"] }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "France (+1 more)" }),
    ).toBeInTheDocument();
  });

  it("is disabled when disabled", () => {
    render(
      <Combobox
        disabled
        items={countries}
        placeholder="Select country"
        trigger="button"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Select country" }),
    ).toBeDisabled();
  });

  it("supports sizes like a Select", () => {
    render(
      <Combobox
        items={countries}
        placeholder="Select country"
        size="lg"
        trigger="button"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Select country" }).className,
    ).toContain("min-h-10");
  });

  it("keeps the default input mode unchanged", () => {
    render(<Combobox items={countries} placeholder="Search" />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });
});
