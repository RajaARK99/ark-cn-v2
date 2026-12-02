import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

function Demo(props: Partial<React.ComponentProps<typeof Accordion>> = {}) {
  return (
    <Accordion orientation="horizontal" {...props}>
      <AccordionItem value="a">
        <AccordionTrigger>Design</AccordionTrigger>
        <AccordionContent>Design body</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Develop</AccordionTrigger>
        <AccordionContent>Develop body</AccordionContent>
      </AccordionItem>
      <AccordionItem disabled value="c">
        <AccordionTrigger>Test</AccordionTrigger>
        <AccordionContent>Test body</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

const trigger = (name: string) => screen.getByRole("button", { name });

describe("Accordion (horizontal)", () => {
  it("lays the items side by side in a bordered row", () => {
    const { container } = render(<Demo />);
    const root = container.querySelector("[data-slot=accordion]");
    expect(root).toHaveAttribute("data-orientation", "horizontal");
    expect(root?.className).toContain("flex");
    expect(root?.className).toContain("border");
    const items = container.querySelectorAll("[data-slot=accordion-item]");
    expect(items[0]?.className).toContain("flex-row");
    expect(items[0]?.className).toContain("border-e");
  });

  it("keeps the vertical layout by default", () => {
    const { container } = render(
      <Accordion>
        <AccordionItem value="a">
          <AccordionTrigger>One</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    expect(container.querySelector("[data-slot=accordion]")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
    expect(
      container.querySelector("[data-slot=accordion-item]")?.className,
    ).toContain("border-b");
  });

  it("runs the label vertically while the chevron stays upright above it", () => {
    const { container } = render(<Demo />);
    const trig = container.querySelector("[data-slot=accordion-trigger]");
    expect(trig?.className).toContain("flex-col-reverse");
    const label = trig?.querySelector("span");
    expect(label?.className).toContain("[writing-mode:vertical-rl]");
    expect(label).toHaveTextContent("Design");
    expect(
      trig?.querySelector("[data-slot=accordion-indicator]"),
    ).not.toBeNull();
  });

  it("flips the chevron in RTL", () => {
    const { container } = render(<Demo />);
    expect(
      container
        .querySelector("[data-slot=accordion-indicator] svg")
        ?.getAttribute("class"),
    ).toContain("rtl:-scale-x-100");
  });

  it("opens one strip at a time and can close it", async () => {
    render(<Demo />);
    await userEvent.click(trigger("Design"));
    expect(trigger("Design")).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger("Develop"));
    expect(trigger("Develop")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Design")).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger("Develop"));
    expect(trigger("Develop")).toHaveAttribute("aria-expanded", "false");
  });

  it("allows several open with multiple", async () => {
    render(<Demo multiple />);
    await userEvent.click(trigger("Design"));
    await userEvent.click(trigger("Develop"));
    expect(trigger("Design")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Develop")).toHaveAttribute("aria-expanded", "true");
  });

  it("uses Left/Right (not Up/Down) to move between strips", async () => {
    render(<Demo />);
    trigger("Design").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(trigger("Design")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(trigger("Develop")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(trigger("Design")).toHaveFocus();
  });

  it("grows sideways: width animation and a fixed inner width", async () => {
    render(<Demo />);
    await userEvent.click(trigger("Design"));
    const content = screen
      .getByText("Design body")
      .closest("[data-slot=accordion-content]");
    expect(content?.className).toContain("animate-accordion-open-x");
    expect(content?.className).toContain(
      "data-[state=closed]:animate-accordion-close-x",
    );
    expect(screen.getByText("Design body").className).toContain("w-64");
  });

  it("skips disabled strips", async () => {
    render(<Demo />);
    expect(trigger("Test")).toBeDisabled();
    await userEvent.click(trigger("Test"));
    expect(trigger("Test")).toHaveAttribute("aria-expanded", "false");
  });

  it("honours defaultValue", async () => {
    render(<Demo defaultValue={["b"]} />);
    await waitFor(() =>
      expect(trigger("Develop")).toHaveAttribute("aria-expanded", "true"),
    );
  });
});
