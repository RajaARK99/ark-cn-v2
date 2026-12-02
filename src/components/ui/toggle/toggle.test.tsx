import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Toggle, ToggleGroup, ToggleGroupItem } from "./toggle";

describe("Toggle", () => {
  it("toggles pressed on click", async () => {
    render(<Toggle aria-label="Bold">B</Toggle>);
    const t = screen.getByRole("button", { name: "Bold" });
    expect(t).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(t);
    expect(t).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(t);
    expect(t).toHaveAttribute("aria-pressed", "false");
  });

  it("is controllable and reports changes", async () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle aria-label="Bold" onPressedChange={onPressedChange} pressed>
        B
      </Toggle>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(onPressedChange).toHaveBeenCalledWith(false);
  });

  it("toggles with the keyboard and can be disabled", async () => {
    render(
      <>
        <Toggle aria-label="A">A</Toggle>
        <Toggle aria-label="B" disabled>
          B
        </Toggle>
      </>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "A" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "B" })).toBeDisabled();
  });

  it("applies variant and size", () => {
    render(
      <Toggle aria-label="x" size="lg" variant="outline">
        x
      </Toggle>,
    );
    const cls = screen.getByRole("button", { name: "x" }).className;
    expect(cls).toContain("h-10");
    expect(cls).toContain("border-input");
  });
});

describe("ToggleGroup", () => {
  function Group(props: Partial<React.ComponentProps<typeof ToggleGroup>>) {
    return (
      <ToggleGroup aria-label="Align" {...props}>
        <ToggleGroupItem aria-label="Left" value="left">
          L
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Center" value="center">
          C
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Right" value="right">
          R
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }

  it("single selection moves between items", async () => {
    render(<Group defaultValue={["left"]} />);
    expect(screen.getByRole("radio", { name: "Left" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Right" }));
    expect(screen.getByRole("radio", { name: "Right" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Left" })).not.toBeChecked();
  });

  it("multiple selection allows several and reports the values", async () => {
    const onValueChange = vi.fn();
    render(<Group multiple onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Left" }));
    await userEvent.click(screen.getByRole("button", { name: "Right" }));
    expect(onValueChange).toHaveBeenLastCalledWith({
      value: ["left", "right"],
    });
  });

  it("attached groups join their items", () => {
    const { container } = render(<Group attached />);
    expect(container.querySelector("[data-slot=toggle-group]")).toHaveAttribute(
      "data-attached",
      "true",
    );
  });

  it("items inherit the group variant and size", () => {
    render(<Group size="sm" variant="outline" />);
    const cls = screen.getAllByRole("radio")[0]?.className ?? "";
    expect(cls).toContain("border-input");
    expect(cls).toContain("h-8");
  });
});
