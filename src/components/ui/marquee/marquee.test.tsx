import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee, MarqueeItem } from "./marquee";

describe("Marquee", () => {
  it("renders its items", () => {
    render(
      <Marquee aria-label="Partners">
        <MarqueeItem>Acme</MarqueeItem>
        <MarqueeItem>Globex</MarqueeItem>
      </Marquee>,
    );
    expect(screen.getAllByText("Acme").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Globex").length).toBeGreaterThan(0);
  });

  it("is named by aria-label", () => {
    render(
      <Marquee aria-label="Partners">
        <MarqueeItem>Acme</MarqueeItem>
      </Marquee>,
    );
    expect(screen.getByLabelText("Partners")).toBeInTheDocument();
  });

  it("fades both edges by default and can turn it off", () => {
    const { container, rerender } = render(
      <Marquee>
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(container.querySelectorAll("[data-part=edge]")).toHaveLength(2);
    rerender(
      <Marquee fade={false}>
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(container.querySelectorAll("[data-part=edge]")).toHaveLength(0);
  });

  it("clips overflow", () => {
    const { container } = render(
      <Marquee>
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(container.querySelector("[data-slot=marquee]")?.className).toContain(
      "overflow-hidden",
    );
  });
});

describe("Marquee pausing", () => {
  const root = () =>
    document.querySelector("[data-slot=marquee]") as HTMLElement;

  it("controlled paused marks the root so the animation can stop", () => {
    const { rerender } = render(
      <Marquee aria-label="m" paused>
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(root()).toHaveAttribute("data-paused");
    rerender(
      <Marquee aria-label="m" paused={false}>
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(root()).not.toHaveAttribute("data-paused");
  });

  it("the root pauses every descendant animation when paused", () => {
    render(
      <Marquee aria-label="m">
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(root().className).toContain(
      "[&[data-paused]_*]:[animation-play-state:paused]!",
    );
  });

  it("the content animates with the Ark animation variables", () => {
    render(
      <Marquee aria-label="m">
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    const content = document.querySelector(
      "[data-part=content]",
    ) as HTMLElement;
    expect(content.className).toContain("[animation-name:marqueeX]");
    expect(content.className).toContain("var(--marquee-duration)");
  });

  it("vertical marquees animate on the Y axis and get a height", () => {
    render(
      <Marquee aria-label="m" side="top">
        <MarqueeItem>a</MarqueeItem>
      </Marquee>,
    );
    expect(root().className).toContain("h-60");
    expect(
      (document.querySelector("[data-part=content]") as HTMLElement).className,
    ).toContain("[animation-name:marqueeY]");
  });
});
