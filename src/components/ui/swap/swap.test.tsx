import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Swap } from "./swap";

const root = () => document.querySelector("[data-slot=swap]") as HTMLElement;
const ind = (type: string) =>
  document.querySelector(
    `[data-part=indicator][data-type=${type}]`,
  ) as HTMLElement;

describe("Swap", () => {
  it("renders both contents and starts in the off state", () => {
    const { container } = render(<Swap off={<i>off</i>} on={<i>on</i>} />);
    expect(container.textContent).toContain("off");
    expect(container.textContent).toContain("on");
    expect(root()).toHaveAttribute("data-swap", "off");
    expect(ind("on")).toHaveAttribute("hidden");
    expect(ind("off")).not.toHaveAttribute("hidden");
  });

  it("swap shows the on content", () => {
    render(<Swap off={<i>off</i>} on={<i>on</i>} swap />);
    expect(root()).toHaveAttribute("data-swap", "on");
    expect(ind("off")).toHaveAttribute("hidden");
    expect(ind("on")).not.toHaveAttribute("hidden");
  });

  it("follows the swap prop", () => {
    const { rerender } = render(<Swap off="a" on="b" swap={false} />);
    rerender(<Swap off="a" on="b" swap />);
    expect(root()).toHaveAttribute("data-swap", "on");
  });

  it("fades the inactive content out with state classes", () => {
    render(<Swap off="a" on="b" />);
    expect(ind("on").className).toContain(
      "group-data-[swap=off]/swap:opacity-0",
    );
    expect(ind("off").className).toContain(
      "group-data-[swap=on]/swap:opacity-0",
    );
  });
});
