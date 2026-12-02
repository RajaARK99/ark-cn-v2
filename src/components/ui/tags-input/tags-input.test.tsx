import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TagsInput } from "./tags-input";

const user = () => userEvent.setup({ delay: 40 });

describe("TagsInput", () => {
  it("renders existing tags with a label", () => {
    render(<TagsInput defaultValue={["react", "ark"]} label="Skills" />);
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("react")).toBeInTheDocument();
    expect(screen.getByText("ark")).toBeInTheDocument();
  });

  it("adds a tag with Enter", async () => {
    const onValueChange = vi.fn();
    render(<TagsInput label="Skills" onValueChange={onValueChange} />);
    const input = screen.getByRole("textbox");
    await user().type(input, "tailwind{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["tailwind"] }),
    );
    expect(screen.getByText("tailwind")).toBeInTheDocument();
  });

  it("adds a tag with the comma delimiter", async () => {
    render(<TagsInput label="Skills" />);
    await user().type(screen.getByRole("textbox"), "one,");
    expect(screen.getByText("one")).toBeInTheDocument();
  });

  it("removes a tag with its button", async () => {
    render(<TagsInput defaultValue={["react", "ark"]} label="Skills" />);
    await userEvent.click(screen.getByRole("button", { name: "Remove react" }));
    expect(screen.queryByText("react")).toBeNull();
    expect(screen.getByText("ark")).toBeInTheDocument();
  });

  it("clear all empties the list", async () => {
    render(<TagsInput clearable defaultValue={["a", "b"]} label="Skills" />);
    await userEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(screen.queryByText("a")).toBeNull();
    expect(screen.queryByRole("button", { name: "Clear all" })).toBeNull();
  });

  it("respects max", async () => {
    render(<TagsInput defaultValue={["a", "b"]} label="Skills" max={2} />);
    await user().type(screen.getByRole("textbox"), "c{Enter}");
    expect(screen.queryByText("c")).toBeNull();
  });

  it("shows a description and the placeholder", () => {
    render(
      <TagsInput
        description="Press Enter to add"
        label="Skills"
        placeholder="Type…"
      />,
    );
    expect(screen.getByText("Press Enter to add")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Type…")).toBeInTheDocument();
  });
});
