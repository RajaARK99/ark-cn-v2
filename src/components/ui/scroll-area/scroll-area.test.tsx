import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScrollArea } from "./scroll-area";

describe("ScrollArea", () => {
  it("renders its content in a focusable, named viewport", () => {
    render(
      <ScrollArea aria-label="Releases" className="h-20">
        <p>Item one</p>
      </ScrollArea>,
    );
    expect(screen.getByText("Item one")).toBeInTheDocument();
    const viewport = screen.getByLabelText("Releases");
    expect(viewport).toHaveAttribute("tabindex", "0");
  });

  it("vertical (default) has a vertical scrollbar only", () => {
    const { container } = render(<ScrollArea>content</ScrollArea>);
    expect(container.querySelectorAll("[data-part=scrollbar]")).toHaveLength(1);
    expect(container.querySelector("[data-part=scrollbar]")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
  });

  it("horizontal and both orientations", () => {
    const h = render(<ScrollArea orientation="horizontal">x</ScrollArea>);
    expect(h.container.querySelector("[data-part=scrollbar]")).toHaveAttribute(
      "data-orientation",
      "horizontal",
    );
    const both = render(<ScrollArea orientation="both">x</ScrollArea>);
    expect(
      both.container.querySelectorAll("[data-part=scrollbar]"),
    ).toHaveLength(2);
    expect(both.container.querySelector("[data-part=corner]")).not.toBeNull();
  });

  it("merges custom classes", () => {
    const { container } = render(<ScrollArea className="h-40">x</ScrollArea>);
    expect(
      container.querySelector("[data-slot=scroll-area]")?.className,
    ).toContain("h-40");
  });
});
