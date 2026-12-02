import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Tag } from "./tag";

describe("Tag", () => {
  it("renders its label with no button by default", () => {
    render(<Tag>Design</Tag>);
    expect(screen.getByText("Design")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows a remove button named after the tag and calls onRemove", async () => {
    const onRemove = vi.fn();
    render(<Tag onRemove={onRemove}>Design</Tag>);
    await userEvent.click(
      screen.getByRole("button", { name: "Remove Design" }),
    );
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("allows a custom remove label", () => {
    render(
      <Tag onRemove={() => {}} removeLabel="Supprimer design">
        Design
      </Tag>,
    );
    expect(
      screen.getByRole("button", { name: "Supprimer design" }),
    ).toBeInTheDocument();
  });

  it("removes from the keyboard", async () => {
    const onRemove = vi.fn();
    render(<Tag onRemove={onRemove}>Design</Tag>);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("applies variants", () => {
    const { container } = render(<Tag variant="primary">x</Tag>);
    expect(container.firstElementChild?.className).toContain("bg-primary");
  });
});
