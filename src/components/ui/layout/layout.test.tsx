import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Container,
  Grid,
  GridItem,
  HStack,
  Section,
  Spacer,
  Stack,
  VStack,
} from "./layout";

const first = (c: HTMLElement) => c.firstElementChild as HTMLElement;

describe("Container", () => {
  it("centres with a max width and responsive padding", () => {
    const { container } = render(<Container />);
    const cls = first(container).className;
    expect(cls).toContain("mx-auto");
    expect(cls).toContain("max-w-6xl");
    expect(cls).toContain("sm:px-6");
  });

  it("supports sizes", () => {
    const { container } = render(<Container size="sm" />);
    expect(first(container).className).toContain("max-w-2xl");
    const full = render(<Container size="full" />);
    expect(first(full.container).className).toContain("max-w-none");
  });
});

describe("Stack", () => {
  it("is a column with a 16px gap by default", () => {
    const { container } = render(<Stack />);
    const cls = first(container).className;
    expect(cls).toContain("flex-col");
    expect(cls).toContain("gap-4");
  });

  it("row, gap, align, justify and wrap", () => {
    const { container } = render(
      <Stack align="center" direction="row" gap={2} justify="between" wrap />,
    );
    const cls = first(container).className;
    expect(cls).toContain("flex-row");
    expect(cls).toContain("gap-2");
    expect(cls).toContain("items-center");
    expect(cls).toContain("justify-between");
    expect(cls).toContain("flex-wrap");
  });

  it("responsive rows collapse to a column on small screens", () => {
    const { container } = render(<Stack direction="row" responsive />);
    expect(first(container).className).toContain("flex-col sm:flex-row");
  });

  it("HStack centres a row and VStack is a column", () => {
    const h = render(<HStack />);
    expect(first(h.container).className).toContain("flex-row");
    expect(first(h.container).className).toContain("items-center");
    const v = render(<VStack />);
    expect(first(v.container).className).toContain("flex-col");
  });

  it("merges custom classes and passes props", () => {
    const { container } = render(<Stack className="p-4" id="x" />);
    expect(first(container).className).toContain("p-4");
    expect(first(container)).toHaveAttribute("id", "x");
  });
});

describe("Grid", () => {
  it("one column by default with a gap", () => {
    const { container } = render(<Grid />);
    expect(first(container).className).toContain("grid-cols-1");
    expect(first(container).className).toContain("gap-4");
  });

  it("applies responsive column counts", () => {
    const { container } = render(<Grid cols={1} lg={4} md={3} sm={2} />);
    const cls = first(container).className;
    expect(cls).toContain("sm:grid-cols-2");
    expect(cls).toContain("md:grid-cols-3");
    expect(cls).toContain("lg:grid-cols-4");
  });

  it("GridItem spans columns", () => {
    const { container } = render(<GridItem span={2} />);
    expect(first(container).className).toContain("col-span-2");
    const all = render(<GridItem span="full" />);
    expect(first(all.container).className).toContain("col-span-full");
  });
});

describe("Spacer and Section", () => {
  it("Spacer takes the free space and is hidden from assistive tech", () => {
    const { container } = render(<Spacer />);
    expect(first(container).className).toContain("flex-1");
    expect(first(container)).toHaveAttribute("aria-hidden", "true");
  });

  it("Section pads by size", () => {
    const { container } = render(<Section size="lg" />);
    expect(first(container).className).toContain("py-20");
  });
});
