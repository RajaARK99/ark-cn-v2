import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty";

describe("Empty", () => {
  it("renders every part with its slot", () => {
    render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <svg aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>No messages</EmptyTitle>
          <EmptyDescription>Nothing yet.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <button type="button">Compose</button>
        </EmptyContent>
      </Empty>,
    );
    expect(screen.getByText("No messages")).toHaveAttribute(
      "data-slot",
      "empty-title",
    );
    expect(screen.getByText("Nothing yet.")).toHaveAttribute(
      "data-slot",
      "empty-description",
    );
    expect(
      screen.getByRole("button", { name: "Compose" }).parentElement,
    ).toHaveAttribute("data-slot", "empty-content");
  });

  it("centres its content and balances text", () => {
    const { container } = render(<Empty>x</Empty>);
    const root = container.firstElementChild;
    expect(root?.className).toContain("items-center");
    expect(root?.className).toContain("text-center");
    expect(root?.className).toContain("text-balance");
  });

  it("media: default has no tile, icon variant draws one", () => {
    const { container, rerender } = render(<EmptyMedia>x</EmptyMedia>);
    expect(container.firstElementChild?.className).not.toContain("bg-muted");
    rerender(<EmptyMedia variant="icon">x</EmptyMedia>);
    expect(container.firstElementChild?.className).toContain("bg-muted");
    expect(container.firstElementChild).toHaveAttribute("data-variant", "icon");
  });

  it("media can be tinted for error and success states", () => {
    const { container, rerender } = render(
      <EmptyMedia tone="error" variant="icon">
        x
      </EmptyMedia>,
    );
    expect(container.firstElementChild?.className).toContain(
      "text-destructive-foreground",
    );
    rerender(
      <EmptyMedia tone="success" variant="icon">
        x
      </EmptyMedia>,
    );
    expect(container.firstElementChild?.className).toContain(
      "text-success-foreground",
    );
  });

  it("merges custom classes", () => {
    const { container } = render(<Empty className="border">x</Empty>);
    expect(container.firstElementChild?.className).toContain("border");
  });
});
