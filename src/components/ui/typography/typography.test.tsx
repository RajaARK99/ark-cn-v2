import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Blockquote,
  H1,
  H2,
  H3,
  H4,
  InlineCode,
  Large,
  Lead,
  List,
  Muted,
  P,
  Prose,
  Small,
} from "./typography";

describe("Typography", () => {
  it("renders headings at the right level", () => {
    render(
      <>
        <H1>One</H1>
        <H2>Two</H2>
        <H3>Three</H3>
        <H4>Four</H4>
      </>,
    );
    for (const [level, text] of [
      [1, "One"],
      [2, "Two"],
      [3, "Three"],
      [4, "Four"],
    ] as const) {
      expect(
        screen.getByRole("heading", { level, name: text }),
      ).toBeInTheDocument();
    }
  });

  it("renders text elements with the right tags", () => {
    render(
      <>
        <P>para</P>
        <Lead>lead</Lead>
        <Muted>muted</Muted>
        <Small>small</Small>
        <Large>large</Large>
        <InlineCode>code</InlineCode>
        <Blockquote>quote</Blockquote>
      </>,
    );
    expect(screen.getByText("para").tagName).toBe("P");
    expect(screen.getByText("small").tagName).toBe("SMALL");
    expect(screen.getByText("code").tagName).toBe("CODE");
    expect(screen.getByText("quote").tagName).toBe("BLOCKQUOTE");
    expect(screen.getByText("muted").className).toContain(
      "text-muted-foreground",
    );
  });

  it("List is bulleted by default and numbered on request", () => {
    const { container, rerender } = render(
      <List>
        <li>a</li>
      </List>,
    );
    expect(container.querySelector("ul")).not.toBeNull();
    rerender(
      <List ordered>
        <li>a</li>
      </List>,
    );
    expect(container.querySelector("ol")).not.toBeNull();
  });

  it("Prose wraps plain HTML", () => {
    const { container } = render(
      <Prose>
        <h2>Title</h2>
      </Prose>,
    );
    expect(container.firstElementChild).toHaveAttribute("data-slot", "prose");
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
  });

  it("merges custom classes", () => {
    render(<P className="text-center">x</P>);
    expect(screen.getByText("x").className).toContain("text-center");
  });
});
