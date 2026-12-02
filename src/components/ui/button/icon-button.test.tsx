import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlusIcon } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import { IconButton } from "./icon-button";

describe("IconButton", () => {
  it("is named by aria-label and uses the icon size", () => {
    render(
      <IconButton aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Add" });
    expect(button.className).toContain("size-9");
  });

  it("supports other icon sizes, variants and clicks", async () => {
    const onClick = vi.fn();
    render(
      <IconButton
        aria-label="Add"
        onClick={onClick}
        size="icon-lg"
        variant="outline"
      >
        <PlusIcon aria-hidden="true" />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Add" });
    expect(button.className).toContain("size-10");
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
