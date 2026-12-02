import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible";

function Demo(props: Partial<React.ComponentProps<typeof Collapsible>> = {}) {
  return (
    <Collapsible {...props}>
      <CollapsibleTrigger asChild>
        <Button>Toggle</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>Hidden stuff</CollapsibleContent>
    </Collapsible>
  );
}

describe("Collapsible", () => {
  it("is collapsed by default with aria-expanded=false", () => {
    render(<Demo />);
    expect(screen.getByRole("button", { name: "Toggle" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByText("Hidden stuff")).not.toBeVisible();
  });

  it("toggles on click", async () => {
    render(<Demo />);
    const toggle = screen.getByRole("button", { name: "Toggle" });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(screen.getByText("Hidden stuff")).toBeVisible());
    await userEvent.click(toggle);
    await waitFor(() =>
      expect(toggle).toHaveAttribute("aria-expanded", "false"),
    );
    await waitFor(() =>
      expect(screen.getByText("Hidden stuff")).not.toBeVisible(),
    );
  });

  it("supports defaultOpen", () => {
    render(<Demo defaultOpen />);
    expect(screen.getByText("Hidden stuff")).toBeVisible();
  });

  it("is controllable and reports changes", async () => {
    const onOpenChange = vi.fn();
    render(<Demo onOpenChange={onOpenChange} open={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Toggle" }));
    expect(onOpenChange).toHaveBeenCalledWith(
      expect.objectContaining({ open: true }),
    );
    expect(screen.getByText("Hidden stuff")).not.toBeVisible();
  });

  it("toggles with the keyboard", async () => {
    render(<Demo />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByText("Hidden stuff")).toBeVisible();
  });

  it("animates the height", () => {
    render(<Demo />);
    const content = screen.getByText("Hidden stuff");
    expect(content.className).toContain("animate-accordion-down");
    expect(content.className).toContain("overflow-hidden");
  });
});
