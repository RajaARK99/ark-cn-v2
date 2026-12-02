import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import {
  SimpleTooltip,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./tooltip";

describe("Tooltip", () => {
  it("is hidden until hovered", () => {
    render(
      <SimpleTooltip content="Add to library">
        <Button>Add</Button>
      </SimpleTooltip>,
    );
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows on hover after the delay and hides on leave", async () => {
    render(
      <SimpleTooltip content="Add to library" openDelay={0}>
        <Button>Add</Button>
      </SimpleTooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Add" });
    await userEvent.hover(trigger);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Add to library",
    );
    await userEvent.unhover(trigger);
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("shows on keyboard focus and hides with Escape", async () => {
    render(
      <SimpleTooltip content="Add to library" openDelay={0}>
        <Button>Add</Button>
      </SimpleTooltip>,
    );
    await userEvent.tab();
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("describes the trigger for assistive tech", async () => {
    render(
      <SimpleTooltip content="Add to library" openDelay={0}>
        <Button>Add</Button>
      </SimpleTooltip>,
    );
    await userEvent.hover(screen.getByRole("button", { name: "Add" }));
    await screen.findByRole("tooltip");
    expect(screen.getByRole("button", { name: "Add" })).toHaveAttribute(
      "aria-describedby",
    );
  });

  it("works with the part-based API", async () => {
    render(
      <Tooltip openDelay={0}>
        <TooltipTrigger asChild>
          <Button>Info</Button>
        </TooltipTrigger>
        <TooltipContent>More details</TooltipContent>
      </Tooltip>,
    );
    await userEvent.hover(screen.getByRole("button", { name: "Info" }));
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "More details",
    );
  });
});
