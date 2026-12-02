import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TableOfContents, type TocItem, TocSelect } from "./toc";

const items: TocItem[] = [
  { depth: 2, label: "Introduction", value: "intro" },
  { depth: 3, label: "Requirements", value: "req" },
  { depth: 2, label: "Usage", value: "usage" },
];

describe("TableOfContents", () => {
  it("is a named navigation landmark with a link per heading", () => {
    render(<TableOfContents items={items} />);
    expect(
      screen.getByRole("navigation", { name: "On this page" }),
    ).toBeInTheDocument();
    for (const [label, id] of [
      ["Introduction", "intro"],
      ["Requirements", "req"],
      ["Usage", "usage"],
    ]) {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        `#${id}`,
      );
    }
  });

  it("uses a custom title", () => {
    render(<TableOfContents items={items} title="Contents" />);
    expect(screen.getByText("Contents")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Contents" }),
    ).toBeInTheDocument();
  });

  it("indents deeper headings", () => {
    const { container } = render(<TableOfContents items={items} />);
    const rows = [
      ...container.querySelectorAll("[data-part=item]"),
    ] as HTMLElement[];
    expect(rows[0]?.style.paddingInlineStart).toBe("0rem");
    expect(rows[1]?.style.paddingInlineStart).toBe("0.75rem");
  });
});

describe("TableOfContents variants", () => {
  const nav = () => document.querySelector("[data-slot=toc]") as HTMLElement;

  it("line has a rail and an indicator, the others do not", () => {
    const { rerender } = render(<TableOfContents items={items} />);
    expect(nav()).toHaveAttribute("data-variant", "line");
    expect(document.querySelector("[data-part=indicator]")).not.toBeNull();
    rerender(<TableOfContents items={items} variant="plain" />);
    expect(document.querySelector("[data-part=indicator]")).toBeNull();
  });

  it("numbered adds 1, 1.1, 2 numbering", () => {
    render(<TableOfContents items={items} variant="numbered" />);
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveTextContent("1Introduction");
    expect(links[1]).toHaveTextContent("1.1Requirements");
    expect(links[2]).toHaveTextContent("2Usage");
  });

  it.each(["dots", "pill"] as const)("%s renders every link", (variant) => {
    render(<TableOfContents items={items} variant={variant} />);
    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(nav()).toHaveAttribute("data-variant", variant);
  });
});

describe("TocSelect", () => {
  it("lists every heading and jumps by setting the hash", async () => {
    const user = (await import("@testing-library/user-event")).default;
    render(<TocSelect items={items} />);
    const select = screen.getByRole("combobox", { name: "Jump to section" });
    expect(select.querySelectorAll("option")).toHaveLength(4);
    await user.selectOptions(select, "usage");
    expect(window.location.hash).toBe("#usage");
  });
});
