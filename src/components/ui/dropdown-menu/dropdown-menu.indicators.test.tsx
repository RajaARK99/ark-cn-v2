import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

function Demo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked value="bookmarks">
          Bookmarks
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value="a">
          <DropdownMenuRadioItem value="a">Alpha</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe("DropdownMenu indicators", () => {
  it("checkbox check sits at the end of the row (logical, so it flips in RTL)", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const item = await screen.findByRole("menuitemcheckbox", {
      name: "Bookmarks",
    });
    expect(item.className).toContain("pe-8");
    expect(item.className).not.toContain("ps-8");
    const indicator = item.querySelector("[data-part=item-indicator]");
    expect(indicator?.className).toContain("end-2");
    expect(indicator?.className).not.toContain("start-2");
  });

  it("radio dot sits at the end of the row", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const item = await screen.findByRole("menuitemradio", { name: "Alpha" });
    expect(item.className).toContain("pe-8");
    expect(
      item.querySelector("[data-part=item-indicator]")?.className,
    ).toContain("end-2");
  });
});
