import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Command, CommandDialog, type CommandItem } from "./command";

const items = (extra: Partial<CommandItem> = {}): CommandItem[] => [
  { group: "Suggestions", label: "Calendar", value: "calendar" },
  {
    group: "Suggestions",
    keywords: ["create", "document"],
    label: "New file",
    shortcut: "⌘N",
    value: "new",
  },
  { group: "Settings", label: "Preferences", value: "prefs" },
  { disabled: true, group: "Settings", label: "Billing", value: "billing" },
  ...(extra.value ? [extra as CommandItem] : []),
];

const options = () => screen.queryAllByRole("option");

describe("Command", () => {
  it("lists every item with group headings and shortcuts", () => {
    render(<Command items={items()} />);
    expect(options()).toHaveLength(4);
    expect(screen.getByText("Suggestions")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("⌘N")).toBeInTheDocument();
  });

  it("filters by label while typing", async () => {
    render(<Command items={items()} />);
    await userEvent.type(screen.getByRole("combobox"), "pref");
    expect(options().map((o) => o.textContent)).toEqual(["Preferences"]);
  });

  it("also matches keywords", async () => {
    render(<Command items={items()} />);
    await userEvent.type(screen.getByRole("combobox"), "docum");
    expect(options().map((o) => o.textContent)).toEqual(["New file⌘N"]);
  });

  it("shows the empty message when nothing matches", async () => {
    render(<Command emptyText="Nothing found" items={items()} />);
    await userEvent.type(screen.getByRole("combobox"), "zzz");
    expect(await screen.findByText("Nothing found")).toBeInTheDocument();
    expect(options()).toHaveLength(0);
  });

  it("runs the item's onSelect and the list onSelect when clicked", async () => {
    const itemSelect = vi.fn();
    const onSelect = vi.fn();
    render(
      <Command
        items={[{ label: "Open", onSelect: itemSelect, value: "open" }]}
        onSelect={onSelect}
      />,
    );
    await userEvent.click(screen.getByRole("option", { name: "Open" }));
    expect(itemSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "open" }),
    );
  });

  it("highlights with arrow keys and runs with Enter", async () => {
    const onSelect = vi.fn();
    render(<Command items={items()} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "new" }),
    );
  });

  it("highlights the first match as you type, so Enter runs it", async () => {
    const onSelect = vi.fn();
    render(<Command items={items()} onSelect={onSelect} />);
    await userEvent.type(screen.getByRole("combobox"), "pref{Enter}");
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "prefs" }),
    );
  });

  it("never runs disabled items", async () => {
    const onSelect = vi.fn();
    render(<Command items={items()} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("option", { name: "Billing" }));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("keeps nothing checked after a selection", async () => {
    render(<Command items={items()} />);
    await userEvent.click(screen.getByRole("option", { name: "Calendar" }));
    expect(screen.getByRole("option", { name: "Calendar" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("labels the search field and supports a custom placeholder", () => {
    render(<Command inputLabel="Find" items={items()} placeholder="Search…" />);
    expect(screen.getByRole("combobox", { name: "Find" })).toHaveAttribute(
      "placeholder",
      "Search…",
    );
  });
});

function Palette({ onSelect }: { onSelect?: (i: CommandItem) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span>{open ? "open" : "closed"}</span>
      <CommandDialog
        hotkey="k"
        items={items()}
        onOpenChange={setOpen}
        onSelect={onSelect}
        open={open}
      />
    </>
  );
}

describe("CommandDialog", () => {
  it("opens with Ctrl+K and toggles closed again", async () => {
    render(<Palette />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(
      await screen.findByRole("dialog", { name: "Command palette" }),
    ).toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("focuses the search field when opened", async () => {
    render(<Palette />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
  });

  it("closes after choosing an item and reports it", async () => {
    const onSelect = vi.fn();
    render(<Palette onSelect={onSelect} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await userEvent.click(
      await screen.findByRole("option", { name: "Calendar" }),
    );
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "calendar" }),
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("closes with Escape", async () => {
    render(<Palette />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
