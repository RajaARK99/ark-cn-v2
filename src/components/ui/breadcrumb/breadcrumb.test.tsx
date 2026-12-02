import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";

function Demo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

describe("Breadcrumb", () => {
  it("is a labelled navigation landmark with an ordered list", () => {
    render(<Demo />);
    expect(
      screen.getByRole("navigation", { name: "breadcrumb" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("links earlier items and marks the current page", () => {
    render(<Demo />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByText("Current")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Current").tagName).toBe("SPAN");
  });

  it("hides separators from assistive tech", () => {
    const { container } = render(<Demo />);
    const seps = container.querySelectorAll("[data-slot=breadcrumb-separator]");
    expect(seps).toHaveLength(2);
    for (const sep of seps) expect(sep).toHaveAttribute("aria-hidden", "true");
  });

  it("mirrors the default chevron in RTL and accepts a custom separator", () => {
    const { container } = render(<Demo />);
    const seps = container.querySelectorAll("[data-slot=breadcrumb-separator]");
    expect(seps[0]?.querySelector("svg")?.getAttribute("class")).toContain(
      "rtl:-scale-x-100",
    );
    expect(seps[1]).toHaveTextContent("/");
  });

  it("offers a screen-reader label for the ellipsis", () => {
    render(<Demo />);
    expect(screen.getByText("More")).toHaveClass("sr-only");
  });

  it("renders a custom element with asChild", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <button type="button">Router link</button>
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(
      screen.getByRole("button", { name: "Router link" }).className,
    ).toContain("hover:text-foreground");
  });
});
