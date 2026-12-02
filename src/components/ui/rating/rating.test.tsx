import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Rating } from "./rating";

const stars = (c: HTMLElement) => [...c.querySelectorAll("[data-part=item]")];

describe("Rating", () => {
  it("shows five stars by default and a label", () => {
    const { container } = render(<Rating label="Quality" />);
    expect(stars(container)).toHaveLength(5);
    expect(screen.getByText("Quality")).toBeInTheDocument();
  });

  it("count changes the number of stars", () => {
    const { container } = render(<Rating aria-label="x" count={3} />);
    expect(stars(container)).toHaveLength(3);
  });

  it("clicking a star sets the value", async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Rating label="Quality" onValueChange={onValueChange} />,
    );
    await userEvent.click(stars(container)[3] as HTMLElement);
    expect(onValueChange).toHaveBeenCalledWith({ value: 4 });
  });

  it("highlights up to the value", () => {
    const { container } = render(<Rating defaultValue={3} label="x" />);
    const highlighted = stars(container).filter((s) =>
      s.hasAttribute("data-highlighted"),
    );
    expect(highlighted).toHaveLength(3);
  });

  it("readOnly ignores clicks", async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Rating
        defaultValue={2}
        label="x"
        onValueChange={onValueChange}
        readOnly
      />,
    );
    await userEvent.click(stars(container)[4] as HTMLElement);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("disabled ignores clicks", async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Rating disabled label="x" onValueChange={onValueChange} />,
    );
    await userEvent.click(stars(container)[1] as HTMLElement);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("supports half stars", () => {
    const { container } = render(
      <Rating allowHalf defaultValue={2.5} label="x" />,
    );
    expect(container.querySelector("[data-half]")).not.toBeNull();
  });

  it("sizes the stars", () => {
    const { container } = render(<Rating label="x" size="lg" />);
    expect(container.querySelector("svg")?.getAttribute("class")).toContain(
      "size-8",
    );
  });
});
