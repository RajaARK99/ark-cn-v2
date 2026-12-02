import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

function Demo({
  swipeDirection,
  showCloseButton,
}: {
  swipeDirection?: "up" | "down" | "start" | "end";
  showCloseButton?: boolean;
}) {
  return (
    <Drawer swipeDirection={swipeDirection}>
      <DrawerTrigger asChild>
        <Button>Open</Button>
      </DrawerTrigger>
      <DrawerContent showCloseButton={showCloseButton}>
        <DrawerHeader>
          <DrawerTitle>Move goal</DrawerTitle>
          <DrawerDescription>Set a goal.</DrawerDescription>
        </DrawerHeader>
        <DrawerClose asChild>
          <Button>Cancel</Button>
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

const content = () =>
  document.querySelector("[data-slot=drawer-content]") as HTMLElement;

describe("Drawer", () => {
  it("is unmounted until opened, then a named dialog", async () => {
    render(<Demo />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(
      await screen.findByRole("dialog", { name: "Move goal" }),
    ).toBeInTheDocument();
  });

  it("is a bottom drawer by default with a drag handle", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    expect(content().className).toContain("rounded-t-2xl");
    expect(document.querySelector("[data-slot=drawer-grabber]")).not.toBeNull();
  });

  it.each([
    ["up", "rounded-b-2xl", true],
    ["start", "border-e", false],
    ["end", "border-s", false],
  ] as const)(
    "swipeDirection=%s attaches the matching edge",
    async (dir, cls, grabber) => {
      render(<Demo swipeDirection={dir} />);
      await userEvent.click(screen.getByRole("button", { name: "Open" }));
      await screen.findByRole("dialog");
      expect(content().className).toContain(cls);
      expect(!!document.querySelector("[data-slot=drawer-grabber]")).toBe(
        grabber,
      );
    },
  );

  it("closes with Escape and with DrawerClose", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" }),
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("shows an optional close button", async () => {
    render(<Demo showCloseButton />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
