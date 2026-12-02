import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Splitter, SplitterHandle, SplitterPanel } from "./splitter";

function Demo({ orientation }: { orientation?: "horizontal" | "vertical" }) {
  return (
    <Splitter
      orientation={orientation}
      panels={[{ id: "a", minSize: 20 }, { id: "b" }]}
    >
      <SplitterPanel id="a">Left</SplitterPanel>
      <SplitterHandle aria-label="Resize panels" id="a:b" />
      <SplitterPanel id="b">Right</SplitterPanel>
    </Splitter>
  );
}

describe("Splitter", () => {
  it("renders both panels and a handle", () => {
    render(<Demo />);
    expect(screen.getByText("Left")).toBeInTheDocument();
    expect(screen.getByText("Right")).toBeInTheDocument();
    expect(
      screen.getByRole("separator", { name: "Resize panels" }),
    ).toBeInTheDocument();
  });

  it("the handle is focusable and exposes its orientation", () => {
    render(<Demo />);
    const handle = screen.getByRole("separator", { name: "Resize panels" });
    expect(handle).toHaveAttribute("tabindex", "0");
    expect(handle).toHaveAttribute("aria-orientation");
  });

  it("supports a vertical orientation", () => {
    const { container } = render(<Demo orientation="vertical" />);
    expect(container.querySelector("[data-slot=splitter]")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
  });

  it("the handle has a default label", () => {
    render(
      <Splitter panels={[{ id: "a" }, { id: "b" }]}>
        <SplitterPanel id="a">A</SplitterPanel>
        <SplitterHandle id="a:b" />
        <SplitterPanel id="b">B</SplitterPanel>
      </Splitter>,
    );
    expect(
      screen.getByRole("separator", { name: "Resize" }),
    ).toBeInTheDocument();
  });
});
