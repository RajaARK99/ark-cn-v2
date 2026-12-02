import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function Demo({ variant }: { variant?: "default" | "underline" }) {
  return (
    <Tabs defaultValue="a" orientation="vertical">
      <TabsList variant={variant}>
        <TabsTrigger value="a">Alpha</TabsTrigger>
        <TabsTrigger value="b">Beta</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Panel A</TabsContent>
      <TabsContent value="b">Panel B</TabsContent>
    </Tabs>
  );
}

describe("Tabs (vertical, underline)", () => {
  it("stacks the tabs beside the panel", () => {
    const { container } = render(<Demo variant="underline" />);
    expect(container.querySelector("[data-slot=tabs]")?.className).toContain(
      "data-[orientation=vertical]:flex-row",
    );
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
    expect(screen.getByRole("tablist").className).toContain(
      "data-[orientation=vertical]:flex-col",
    );
  });

  it("draws the rail on the start side, not under the tabs", () => {
    render(<Demo variant="underline" />);
    const list = screen.getByRole("tablist");
    expect(list.className).toContain("data-[orientation=vertical]:border-s");
    expect(list.className).toContain("data-[orientation=horizontal]:border-b");
    expect(list).toHaveAttribute("data-variant", "underline");
  });

  it("rounds only the outer side of each tab, so the line stays straight", () => {
    render(<Demo variant="underline" />);
    const tab = screen.getByRole("tab", { name: "Alpha" });
    expect(tab.className).toContain(
      "data-[orientation=vertical]:rounded-s-none",
    );
    expect(tab.className).toContain(
      "data-[orientation=horizontal]:rounded-b-none",
    );
  });

  it("makes the tabs full width and start-aligned", () => {
    render(<Demo variant="underline" />);
    const tab = screen.getByRole("tab", { name: "Alpha" });
    expect(tab.className).toContain("data-[orientation=vertical]:w-full");
    expect(tab.className).toContain(
      "data-[orientation=vertical]:justify-start",
    );
  });

  it("renders a vertical line indicator at the start, sized to the active tab", async () => {
    const { container } = render(<Demo variant="underline" />);
    await waitFor(() =>
      expect(
        container.querySelector("[data-slot=tabs-indicator]"),
      ).not.toBeNull(),
    );
    const indicator = container.querySelector(
      "[data-slot=tabs-indicator]",
    ) as HTMLElement;
    expect(indicator).toHaveAttribute("data-orientation", "vertical");
    expect(indicator.style.width).toBe("2px");
    expect(indicator.style.insetInlineStart).toBe("0px");
    expect(indicator.className).toContain("bg-primary");
  });

  it("switches panels on click and with Up/Down arrows", async () => {
    render(<Demo variant="underline" />);
    await userEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() =>
      expect(screen.getByRole("tab", { name: "Alpha" })).toHaveFocus(),
    );
  });

  it("the default (pill) variant also works vertically", () => {
    render(<Demo />);
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "data-variant",
      "default",
    );
    expect(screen.getByRole("tablist").className).not.toContain("border-s");
  });
});
