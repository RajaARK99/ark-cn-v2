import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./pagination";

const pageButtons = () =>
  screen
    .getAllByRole("button")
    .filter((b) => /^\d+$/.test(b.textContent ?? ""));

describe("Pagination", () => {
  it("is a navigation landmark with the current page marked", () => {
    render(<Pagination count={100} defaultPage={3} pageSize={10} />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^page 3$/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("collapses long ranges with ellipses and keeps first/last", () => {
    const { container } = render(
      <Pagination count={200} defaultPage={10} pageSize={10} />,
    );
    expect(pageButtons().map((b) => b.textContent)).toEqual([
      "1",
      "9",
      "10",
      "11",
      "20",
    ]);
    expect(container.querySelectorAll("[data-part=ellipsis]")).toHaveLength(2);
  });

  it("shows every page when there are few", () => {
    render(<Pagination count={30} pageSize={10} />);
    expect(pageButtons().map((b) => b.textContent)).toEqual(["1", "2", "3"]);
  });

  it("goes to a page on click and reports it", async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={50} onPageChange={onPageChange} pageSize={10} />);
    await userEvent.click(screen.getByRole("button", { name: /^page 3$/i }));
    expect(onPageChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 3 }),
    );
    expect(screen.getByRole("button", { name: /^page 3$/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("steps with next and previous, and disables them at the ends", async () => {
    render(<Pagination count={30} defaultPage={1} pageSize={10} />);
    const prev = screen.getByRole("button", { name: /previous/i });
    const next = screen.getByRole("button", { name: /next/i });
    expect(prev).toBeDisabled();
    await userEvent.click(next);
    expect(screen.getByRole("button", { name: /^page 2$/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await userEvent.click(next);
    expect(next).toBeDisabled();
    await userEvent.click(prev);
    expect(screen.getByRole("button", { name: /^page 2$/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("is controllable with page", () => {
    render(<Pagination count={100} page={4} pageSize={10} />);
    expect(screen.getByRole("button", { name: /^page 4$/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("adds first and last buttons with showEdges", async () => {
    render(<Pagination count={100} defaultPage={5} pageSize={10} showEdges />);
    const current = () =>
      document.querySelector("[aria-current=page]")?.textContent;
    await userEvent.click(
      screen.getByRole("button", { name: /^first page$/i }),
    );
    expect(current()).toBe("1");
    await userEvent.click(screen.getByRole("button", { name: /^last page$/i }));
    expect(current()).toBe("10");
  });

  it("shows Previous/Next text with showLabels and not otherwise", () => {
    const { rerender } = render(<Pagination count={50} pageSize={10} />);
    expect(screen.queryByText("Next")).not.toBeInTheDocument();
    rerender(<Pagination count={50} pageSize={10} showLabels />);
    expect(screen.getByText("Next")).toBeInTheDocument();
    expect(screen.getByText("Previous")).toBeInTheDocument();
  });

  it("mirrors the arrows in RTL and hides decorative icons", () => {
    render(<Pagination count={50} pageSize={10} />);
    const svgs = screen
      .getByRole("button", { name: /next/i })
      .querySelectorAll("svg");
    expect(svgs[0]?.getAttribute("class")).toContain("rtl:-scale-x-100");
    expect(svgs[0]).toHaveAttribute("aria-hidden", "true");
  });

  it("uses square icon-sized buttons per size", () => {
    render(<Pagination count={50} pageSize={10} size="lg" />);
    expect(pageButtons()[0]?.className).toContain("size-10");
  });
});
