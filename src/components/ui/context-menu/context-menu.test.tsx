import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu";

function Demo({
  onSelect = () => {},
}: {
  onSelect?: (d: { value: string }) => void;
}) {
  return (
    <ContextMenu onSelect={onSelect}>
      <ContextMenuTrigger data-testid="area">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem value="copy">
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="delete" variant="destructive">
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

const rightClick = () =>
  fireEvent.contextMenu(screen.getByTestId("area"), {
    clientX: 40,
    clientY: 30,
  });

describe("ContextMenu", () => {
  it("is closed until right-clicked", () => {
    render(<Demo />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens on right-click with its items", async () => {
    render(<Demo />);
    rightClick();
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Copy/ })).toBeInTheDocument();
    expect(screen.getByText("⌘C")).toBeInTheDocument();
  });

  it("selecting an item reports it and closes", async () => {
    const onSelect = vi.fn();
    render(<Demo onSelect={onSelect} />);
    rightClick();
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Copy/ }),
    );
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "copy" }),
    );
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("closes with Escape", async () => {
    render(<Demo />);
    rightClick();
    await screen.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("shares the destructive item style", async () => {
    render(<Demo />);
    rightClick();
    expect(
      (await screen.findByRole("menuitem", { name: "Delete" })).className,
    ).toContain("text-destructive-foreground");
  });
});
