import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

function Demo(props: Partial<React.ComponentProps<typeof Popover>> = {}) {
  return (
    <Popover {...props}>
      <PopoverTrigger asChild>
        <Button>Open</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Dimensions</PopoverTitle>
        <PopoverDescription>Set the size.</PopoverDescription>
        <PopoverClose asChild>
          <Button>Done</Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

describe("Popover", () => {
  it("is unmounted until opened", () => {
    render(<Demo />);
    expect(screen.queryByText("Dimensions")).not.toBeInTheDocument();
  });

  it("opens from the trigger and exposes its expanded state", async () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "Open" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(await screen.findByText("Dimensions")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("closes with Escape", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByText("Dimensions");
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByText("Dimensions")).not.toBeInTheDocument(),
    );
  });

  it("closes with PopoverClose", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(await screen.findByRole("button", { name: "Done" }));
    await waitFor(() =>
      expect(screen.queryByText("Dimensions")).not.toBeInTheDocument(),
    );
  });

  it("reports open changes", async () => {
    const onOpenChange = vi.fn();
    render(<Demo onOpenChange={onOpenChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onOpenChange).toHaveBeenCalledWith(
      expect.objectContaining({ open: true }),
    );
  });

  it("closes when you click outside", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByText("Dimensions");
    await userEvent.click(document.body);
    await waitFor(() =>
      expect(screen.queryByText("Dimensions")).not.toBeInTheDocument(),
    );
  });
});
