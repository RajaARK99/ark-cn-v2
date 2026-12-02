import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchInput } from "./search-input";

describe("SearchInput", () => {
  it("hides the clear button until there is text", async () => {
    render(<SearchInput aria-label="Search" />);
    expect(
      screen.queryByRole("button", { name: "Clear search" }),
    ).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole("searchbox"), "ark");
    expect(
      screen.getByRole("button", { name: "Clear search" }),
    ).toBeInTheDocument();
  });

  it("clears uncontrolled text and calls onClear", async () => {
    const onClear = vi.fn();
    render(<SearchInput aria-label="Search" onClear={onClear} />);
    const input = screen.getByRole("searchbox");
    await userEvent.type(input, "ark");
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input).toHaveValue("");
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("supports a custom clear label and defaultValue", () => {
    render(
      <SearchInput aria-label="Find" clearLabel="Reset" defaultValue="x" />,
    );
    expect(screen.getByRole("searchbox")).toHaveValue("x");
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("follows a controlled value", () => {
    render(<SearchInput aria-label="Search" onChange={() => {}} value="abc" />);
    expect(screen.getByRole("searchbox")).toHaveValue("abc");
  });
});
