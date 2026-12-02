import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  Sidebar,
  SidebarInput,
  SidebarInset,
  SidebarMenuAction,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarRail,
} from "./sidebar";

describe("Sidebar variants and parts", () => {
  it.each([
    ["sidebar", "border-e"],
    ["floating", "rounded-lg"],
    ["inset", "bg-transparent"],
  ] as const)("variant %s sets its look", (variant, cls) => {
    render(
      <SidebarProvider>
        <Sidebar label="V" variant={variant} />
        <SidebarInset>page</SidebarInset>
      </SidebarProvider>,
    );
    const side = screen.getByRole("complementary");
    expect(side).toHaveAttribute("data-variant", variant);
    expect(side.className).toContain(cls);
  });

  it("inset page styles itself next to an inset sidebar", () => {
    render(
      <SidebarProvider>
        <Sidebar label="V" variant="inset" />
        <SidebarInset>page</SidebarInset>
      </SidebarProvider>,
    );
    expect(screen.getByRole("main").className).toContain(
      "peer-data-[variant=inset]/sidebar:rounded-xl",
    );
  });

  it("the rail toggles the sidebar", async () => {
    render(
      <SidebarProvider>
        <Sidebar label="R">
          <SidebarRail />
        </Sidebar>
      </SidebarProvider>,
    );
    await userEvent.click(
      screen.getByRole("button", { hidden: true, name: "Toggle sidebar" }),
    );
    expect(screen.getByRole("complementary")).toHaveAttribute(
      "data-state",
      "collapsed",
    );
  });

  it("menu action is a labelled button that can show on hover", () => {
    render(
      <SidebarProvider>
        <Sidebar label="A">
          <SidebarMenuAction aria-label="More" showOnHover />
        </Sidebar>
      </SidebarProvider>,
    );
    expect(screen.getByRole("button", { name: "More" }).className).toContain(
      "opacity-0",
    );
  });

  it("skeleton rows are hidden from assistive tech", () => {
    const { container } = render(<SidebarMenuSkeleton showIcon />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("sidebar input accepts typing", async () => {
    render(
      <SidebarProvider>
        <Sidebar label="S">
          <SidebarInput aria-label="Filter" />
        </Sidebar>
      </SidebarProvider>,
    );
    await userEvent.type(screen.getByRole("textbox", { name: "Filter" }), "hi");
    expect(screen.getByRole("textbox", { name: "Filter" })).toHaveValue("hi");
  });
});
