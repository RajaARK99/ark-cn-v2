import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../hover-card";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const arrow = () => document.querySelector("[data-part=arrow]");
const tip = () => document.querySelector("[data-part=arrow-tip]");

describe("Popover arrow", () => {
  function Demo({ showArrow }: { showArrow?: boolean }) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button>Open</Button>
        </PopoverTrigger>
        <PopoverContent showArrow={showArrow}>Hello</PopoverContent>
      </Popover>
    );
  }

  it("has no arrow by default", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByText("Hello");
    expect(arrow()).toBeNull();
  });

  it("renders an arrow with a bordered tip when showArrow is set", async () => {
    render(<Demo showArrow />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByText("Hello");
    expect(arrow()).not.toBeNull();
    expect(tip()?.className).toContain("border-t");
    expect(arrow()?.className).toContain("--arrow-size");
    expect(arrow()?.className).toContain("--arrow-background:var(--popover)");
  });

  it("lets an arrowed popover overflow so the arrow is not clipped", async () => {
    render(<Demo showArrow />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const content = await screen.findByText("Hello");
    expect(content.closest("[data-slot=popover-content]")?.className).toContain(
      "overflow-visible",
    );
  });

  it("keeps the arrow inside the content with the children after it", async () => {
    render(<Demo showArrow />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const content = (await screen.findByText("Hello")).closest(
      "[data-slot=popover-content]",
    );
    expect(content?.contains(arrow())).toBe(true);
    expect(content?.textContent).toBe("Hello");
  });
});

describe("Tooltip arrow", () => {
  function Demo({ showArrow }: { showArrow?: boolean }) {
    return (
      <Tooltip openDelay={0}>
        <TooltipTrigger asChild>
          <Button>Info</Button>
        </TooltipTrigger>
        <TooltipContent showArrow={showArrow}>Details</TooltipContent>
      </Tooltip>
    );
  }

  it("has no arrow by default and an arrow with showArrow", async () => {
    const { unmount } = render(<Demo />);
    await userEvent.hover(screen.getByRole("button", { name: "Info" }));
    await screen.findByRole("tooltip");
    expect(arrow()).toBeNull();
    unmount();
    render(<Demo showArrow />);
    await userEvent.hover(screen.getByRole("button", { name: "Info" }));
    await screen.findByRole("tooltip");
    expect(arrow()).not.toBeNull();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Details");
  });
});

describe("HoverCard arrow", () => {
  it("renders an arrow with showArrow", async () => {
    render(
      <HoverCard closeDelay={0} openDelay={0}>
        <HoverCardTrigger asChild>
          <a href="#x">@ark</a>
        </HoverCardTrigger>
        <HoverCardContent showArrow>Card</HoverCardContent>
      </HoverCard>,
    );
    await userEvent.hover(screen.getByRole("link", { name: "@ark" }));
    await screen.findByText("Card");
    expect(arrow()).not.toBeNull();
  });
});
