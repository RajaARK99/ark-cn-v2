import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

function Demo({ side }: { side?: "start" | "end" | "top" | "bottom" }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Open</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Adjust things.</SheetDescription>
        </SheetHeader>
        <SheetClose asChild>
          <Button>Done</Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}

describe("Sheet", () => {
  it("opens as a named dialog", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(
      await screen.findByRole("dialog", { name: "Settings" }),
    ).toBeInTheDocument();
  });

  it.each(["end", "start", "top", "bottom"] as const)(
    "marks the %s edge",
    async (side) => {
      render(<Demo side={side} />);
      await userEvent.click(screen.getByRole("button", { name: "Open" }));
      expect(await screen.findByRole("dialog")).toHaveAttribute(
        "data-side",
        side,
      );
    },
  );

  it("defaults to the end edge with logical border and RTL-aware animation", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("data-side", "end");
    expect(dialog.className).toContain("border-s");
    expect(dialog.className).toContain(
      "rtl:data-[state=open]:animate-slide-in-from-left",
    );
  });

  it("closes with Escape and with SheetClose", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(await screen.findByRole("button", { name: "Done" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
