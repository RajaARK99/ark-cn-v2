import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTopLink,
  NavigationMenuTrigger,
} from "./navigation-menu";

function Demo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="start">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#install">Install</NavigationMenuLink>
            <NavigationMenuLink href="#theme">Theming</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="parts">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#dialog">Dialog</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="log">
          <NavigationMenuTopLink href="#changelog">
            Changelog
          </NavigationMenuTopLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

describe("NavigationMenu", () => {
  it("renders a navigation landmark with triggers and a plain link", () => {
    render(<Demo />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Getting started" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: "Changelog" })).toHaveAttribute(
      "href",
      "#changelog",
    );
  });

  it("keeps panel links out of view until a trigger opens", () => {
    render(<Demo />);
    // Panels mount lazily, so the links are not in the document until opened.
    expect(screen.queryByRole("link", { name: "Install" })).toBeNull();
  });

  it("opens a panel with the keyboard and shows its links", async () => {
    render(<Demo />);
    screen.getByRole("button", { name: "Getting started" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(
      screen.getByRole("button", { name: "Getting started" }),
    ).toHaveAttribute("aria-expanded", "true");
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Install" })).toBeVisible(),
    );
    expect(screen.getByRole("link", { name: "Theming" })).toBeInTheDocument();
  });

  it("closes with Escape", async () => {
    render(<Demo />);
    screen.getByRole("button", { name: "Getting started" }).focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Getting started" }),
      ).toHaveAttribute("aria-expanded", "false"),
    );
  });

  it("opens one panel at a time", async () => {
    render(<Demo />);
    screen.getByRole("button", { name: "Getting started" }).focus();
    await userEvent.keyboard("{Enter}");
    screen.getByRole("button", { name: "Components" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Components" }),
      ).toHaveAttribute("aria-expanded", "true"),
    );
    expect(
      screen.getByRole("button", { name: "Getting started" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("styles triggers like top-level links, with pointer cursors and a rotating chevron", () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "Getting started" });
    expect(trigger.className).toContain("cursor-pointer");
    expect(trigger.querySelector("svg")?.getAttribute("class")).toContain(
      "group-data-[state=open]:rotate-180",
    );
    expect(screen.getByRole("link", { name: "Changelog" }).className).toContain(
      "cursor-pointer",
    );
  });

  it("places the shared viewport under the menu and shifts it with Ark's CSS variable", () => {
    const { container } = render(<Demo />);
    const viewport = container.querySelector(
      "[data-slot=navigation-menu-viewport]",
    );
    expect(viewport?.className).toContain("translate-x-(--viewport-x)");
    expect(viewport?.className).toContain("top-2");
  });
});
