import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

function Demo(props: Partial<React.ComponentProps<typeof Accordion>> = {}) {
  return (
    <Accordion {...props}>
      <AccordionItem value="one">
        <AccordionTrigger>First</AccordionTrigger>
        <AccordionContent>First body</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionContent>Second body</AccordionContent>
      </AccordionItem>
      <AccordionItem disabled value="three">
        <AccordionTrigger>Third</AccordionTrigger>
        <AccordionContent>Third body</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

const trigger = (name: string) => screen.getByRole("button", { name });

describe("Accordion", () => {
  it("starts collapsed with aria-expanded=false", () => {
    render(<Demo />);
    expect(trigger("First")).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("First body")).not.toBeVisible();
  });

  it("opens an item on click and links trigger to its region", async () => {
    render(<Demo />);
    await userEvent.click(trigger("First"));
    expect(trigger("First")).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First body")).toBeVisible();
    expect(screen.getByRole("region", { name: "First" })).toBeInTheDocument();
  });

  it("opens one at a time by default", async () => {
    render(<Demo />);
    await userEvent.click(trigger("First"));
    await userEvent.click(trigger("Second"));
    expect(trigger("First")).toHaveAttribute("aria-expanded", "false");
    expect(trigger("Second")).toHaveAttribute("aria-expanded", "true");
  });

  it("closes the open item when clicked again (collapsible by default)", async () => {
    render(<Demo />);
    await userEvent.click(trigger("First"));
    await userEvent.click(trigger("First"));
    expect(trigger("First")).toHaveAttribute("aria-expanded", "false");
  });

  it("allows several open with multiple", async () => {
    render(<Demo multiple />);
    await userEvent.click(trigger("First"));
    await userEvent.click(trigger("Second"));
    expect(trigger("First")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Second")).toHaveAttribute("aria-expanded", "true");
  });

  it("honours defaultValue and reports changes", async () => {
    const onValueChange = vi.fn();
    render(<Demo defaultValue={["two"]} onValueChange={onValueChange} />);
    expect(trigger("Second")).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger("First"));
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["one"] }),
    );
  });

  it("does not open disabled items", async () => {
    render(<Demo />);
    expect(trigger("Third")).toBeDisabled();
    await userEvent.click(trigger("Third"));
    expect(trigger("Third")).toHaveAttribute("aria-expanded", "false");
  });

  it("moves focus with arrow keys and toggles with Enter/Space", async () => {
    render(<Demo />);
    trigger("First").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(trigger("Second")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(trigger("Second")).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    expect(trigger("Second")).toHaveAttribute("aria-expanded", "false");
  });

  it("animates open (default) and closed (state-based) and gives triggers a pointer", async () => {
    render(<Demo />);
    await userEvent.click(trigger("First"));
    const body = screen
      .getByText("First body")
      .closest("[data-slot=accordion-content]");
    expect(body?.className).toContain("animate-accordion-down");
    expect(body?.className).toContain(
      "data-[state=closed]:animate-accordion-up",
    );
    expect(trigger("First").className).toContain("cursor-pointer");
  });
});
