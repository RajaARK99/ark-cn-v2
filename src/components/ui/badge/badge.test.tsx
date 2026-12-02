import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders a span with variant classes", () => {
    render(<Badge variant="success">Live</Badge>);
    const badge = screen.getByText("Live");
    expect(badge.tagName).toBe("SPAN");
    expect(badge.className).toContain("bg-success/8");
  });

  it("applies size classes", () => {
    render(<Badge size="lg">Big</Badge>);
    expect(screen.getByText("Big").className).toContain("h-6.5");
  });

  it("renders as the child element with asChild", () => {
    render(
      <Badge asChild>
        <a href="/x">Link</a>
      </Badge>,
    );
    const link = screen.getByRole("link", { name: "Link" });
    expect(link.className).toContain("bg-primary");
  });
});
