import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";

function Demo({
  onSelect = () => {},
}: {
  onSelect?: (d: { value: string }) => void;
}) {
  const [checked, setChecked] = useState(false);
  const [who, setWho] = useState("pedro");
  return (
    <DropdownMenu onSelect={onSelect}>
      <DropdownMenuTrigger asChild>
        <Button>Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem value="profile">
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled value="billing">
            Billing
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={checked}
          onCheckedChange={setChecked}
          value="bookmarks"
        >
          Show bookmarks
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup
          onValueChange={({ value }) => setWho(value)}
          value={who}
        >
          <DropdownMenuRadioItem value="pedro">Pedro</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="colm">Colm</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenu>
          <DropdownMenuSubTrigger>More tools</DropdownMenuSubTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem value="devtools">
              Developer tools
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenuItem value="logout" variant="destructive">
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const openMenu = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Menu" }));
  return screen.findByRole("menu");
};

describe("DropdownMenu", () => {
  it("is unmounted until opened", () => {
    render(<Demo />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens and lists items, groups and shortcuts", async () => {
    render(<Demo />);
    await openMenu();
    expect(
      screen.getByRole("menuitem", { name: /Profile/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("Account")).toBeInTheDocument();
    expect(screen.getByText("⇧⌘P")).toBeInTheDocument();
  });

  it("selecting an item reports its value and closes the menu", async () => {
    const onSelect = vi.fn();
    render(<Demo onSelect={onSelect} />);
    await openMenu();
    await userEvent.click(screen.getByRole("menuitem", { name: /Profile/ }));
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "profile" }),
    );
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("does not select disabled items", async () => {
    const onSelect = vi.fn();
    render(<Demo onSelect={onSelect} />);
    await openMenu();
    expect(screen.getByRole("menuitem", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(screen.getByRole("menuitem", { name: "Billing" }));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("checkbox items toggle without closing the menu", async () => {
    render(<Demo />);
    await openMenu();
    const box = screen.getByRole("menuitemcheckbox", {
      name: "Show bookmarks",
    });
    expect(box).toHaveAttribute("aria-checked", "false");
    await userEvent.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("radio items pick one option without closing the menu", async () => {
    render(<Demo />);
    await openMenu();
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Colm" }));
    expect(screen.getByRole("menuitemradio", { name: "Colm" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("menuitemradio", { name: "Pedro" }),
    ).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("navigates with arrow keys and selects with Enter", async () => {
    const onSelect = vi.fn();
    render(<Demo onSelect={onSelect} />);
    await openMenu();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("closes with Escape", async () => {
    render(<Demo />);
    await openMenu();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("styles destructive items and gives items a pointer cursor", async () => {
    render(<Demo />);
    await openMenu();
    const logout = screen.getByRole("menuitem", { name: "Log out" });
    expect(logout.className).toContain("text-destructive-foreground");
    expect(logout.className).toContain("cursor-pointer");
  });

  it("opens a submenu from its trigger row", async () => {
    render(<Demo />);
    await openMenu();
    await userEvent.hover(screen.getByRole("menuitem", { name: "More tools" }));
    expect(
      await screen.findByRole("menuitem", { name: "Developer tools" }),
    ).toBeInTheDocument();
  });
});
