import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./sheet";

type Side = "start" | "end" | "top" | "bottom";
type Variant = "default" | "straight" | "inset";

function Demo({ side, variant }: { side?: Side; variant?: Variant }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Open</Button>
      </SheetTrigger>
      <SheetContent side={side} variant={variant}>
        <SheetTitle>Panel</SheetTitle>
      </SheetContent>
    </Sheet>
  );
}

const open = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Open" }));
  return screen.findByRole("dialog");
};

describe("Sheet variants", () => {
  it("defaults to the default variant", async () => {
    render(<Demo />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("data-variant", "default");
    expect(dialog.className).not.toContain("sm:rounded-2xl");
  });

  it.each([
    ["end", "sm:me-4"],
    ["start", "sm:ms-4"],
    ["top", "sm:mt-4"],
    ["bottom", "sm:mb-4"],
  ] as const)(
    "inset floats the %s sheet away from its edge",
    async (side, margin) => {
      render(<Demo side={side} variant="inset" />);
      const dialog = await open();
      expect(dialog).toHaveAttribute("data-variant", "inset");
      expect(dialog.className).toContain(margin);
      expect(dialog.className).toContain("sm:rounded-2xl");
      expect(dialog.className).toContain("sm:border");
    },
  );

  it("inset side sheets keep their margins logical (flip in RTL)", async () => {
    render(<Demo side="end" variant="inset" />);
    const dialog = await open();
    expect(dialog.className).not.toMatch(/sm:m[lr]-4/);
    expect(dialog.className).toContain("sm:h-[calc(100%-2rem)]");
  });

  it.each(["top", "bottom"] as const)(
    "straight removes the rounding on a %s sheet",
    async (side) => {
      render(<Demo side={side} variant="straight" />);
      const dialog = await open();
      expect(dialog.className).toContain("rounded-none");
    },
  );

  it("straight leaves side sheets unchanged", async () => {
    render(<Demo side="end" variant="straight" />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("data-variant", "straight");
    expect(dialog.className).toContain("border-s");
  });

  it("still marks the edge and keeps the slide animation", async () => {
    render(<Demo side="start" variant="inset" />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("data-side", "start");
    expect(dialog.className).toContain("animate-slide-in-from-left");
  });
});
