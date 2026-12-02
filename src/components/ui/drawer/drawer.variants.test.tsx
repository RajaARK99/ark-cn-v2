import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

const content = (index = 0) =>
  document.querySelectorAll("[data-slot=drawer-content]")[index] as HTMLElement;

function Simple(
  props: Partial<React.ComponentProps<typeof Drawer>> & {
    variant?: "default" | "straight" | "inset";
  },
) {
  const { variant, ...root } = props;
  return (
    <Drawer {...root}>
      <DrawerTrigger asChild>
        <Button>Open</Button>
      </DrawerTrigger>
      <DrawerContent variant={variant}>
        <DrawerHeader>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Desc</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>Body</DrawerPanel>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

const open = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Open" }));
  await screen.findByRole("dialog");
};

describe("Drawer position", () => {
  it.each([
    ["bottom", "origin-bottom"],
    ["top", "origin-top"],
    ["end", "border-s"],
    ["start", "border-e"],
  ] as const)("position=%s attaches that edge", async (position, cls) => {
    render(<Simple position={position} />);
    await open();
    expect(content().className).toContain(cls);
  });

  it("position wins over swipeDirection", async () => {
    render(<Simple position="top" swipeDirection="end" />);
    await open();
    expect(content().className).toContain("origin-top");
  });
});

describe("Drawer variants", () => {
  it("default rounds the corners facing the screen", async () => {
    render(<Simple />);
    await open();
    expect(content().className).toContain("rounded-t-2xl");
    expect(content()).toHaveAttribute("data-variant", "default");
  });

  it("straight removes the rounding", async () => {
    render(<Simple variant="straight" />);
    await open();
    expect(content().className).toContain("rounded-none");
    expect(content().className).not.toContain("rounded-t-2xl");
  });

  it.each([
    ["bottom", "sm:mb-4"],
    ["top", "sm:mt-4"],
    ["end", "sm:me-4"],
    ["start", "sm:ms-4"],
  ] as const)(
    "inset floats the %s drawer away from its edge",
    async (position, cls) => {
      render(<Simple position={position} variant="inset" />);
      await open();
      expect(content().className).toContain(cls);
      expect(content().className).toContain("sm:rounded-2xl");
      expect(content().className).not.toContain("rounded-t-2xl");
    },
  );
});

describe("Drawer overdrag bleed", () => {
  it.each([
    ["bottom", "after:top-full"],
    ["top", "after:bottom-full"],
    ["end", "after:start-full"],
    ["start", "after:end-full"],
  ] as const)(
    "extends the %s drawer past its edge so overdrag shows no gap",
    async (position, cls) => {
      render(<Simple position={position} />);
      await open();
      expect(content().className).toContain("after:absolute");
      expect(content().className).toContain("after:bg-popover");
      expect(content().className).toContain(cls);
    },
  );

  it("drops the bleed on inset drawers (they float)", async () => {
    render(<Simple variant="inset" />);
    await open();
    expect(content().className).toContain("sm:after:hidden");
  });
});

describe("Drawer parts", () => {
  it("has a scrolling panel and a bordered footer by default", async () => {
    render(<Simple />);
    await open();
    expect(screen.getByText("Body").className).toContain("overflow-y-auto");
    const footer = document.querySelector("[data-slot=drawer-footer]");
    expect(footer?.className).toContain("border-t");
  });

  it("gives the header room unless a handle sits above it", async () => {
    render(<Simple />);
    await open();
    const header = document.querySelector("[data-slot=drawer-header]");
    expect(header?.className).toContain("pt-6");
    expect(header?.className).toContain("[[data-slot=drawer-grabber]+&]:pt-2");
    expect(header?.previousElementSibling).toBe(
      document.querySelector("[data-slot=drawer-grabber]"),
    );
  });

  it("puts the top drawer's handle after the content", async () => {
    render(<Simple position="top" />);
    await open();
    const grabber = document.querySelector("[data-slot=drawer-grabber]");
    expect(grabber?.previousElementSibling).not.toBeNull();
    expect(grabber?.nextElementSibling).toBeNull();
  });
});

describe("Drawer snap points", () => {
  it("makes the panel viewport-tall so Ark can slide it between points", async () => {
    render(<Simple defaultSnapPoint={0.5} snapPoints={[0.5, 1]} />);
    await open();
    expect(content().className).toContain("h-dvh");
    expect(content().className).toContain("max-h-none");
  });

  it("keeps the normal height without snap points", async () => {
    render(<Simple />);
    await open();
    expect(content().className).not.toContain("h-dvh");
  });
});

function Nested() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Open</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Outer</DrawerTitle>
        </DrawerHeader>
        <Drawer>
          <DrawerTrigger asChild>
            <Button>Open inner</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Inner</DrawerTitle>
            </DrawerHeader>
            <DrawerClose asChild>
              <Button>Close inner</Button>
            </DrawerClose>
          </DrawerContent>
        </Drawer>
      </DrawerContent>
    </Drawer>
  );
}

describe("Nested drawers", () => {
  it("opens a drawer from inside another and closes only the front one", async () => {
    render(<Nested />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Open inner" }));
    await screen.findByRole("dialog", { name: "Inner" });
    expect(
      document.querySelectorAll("[data-slot=drawer-content]"),
    ).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: "Close inner" }));
    await waitFor(() =>
      expect(
        document.querySelectorAll("[data-slot=drawer-content]"),
      ).toHaveLength(1),
    );
    expect(screen.getByRole("dialog", { name: "Outer" })).toBeInTheDocument();
  });

  // Ark sets data-nested-drawer-open after measuring the nested drawer, which needs real layout
  // (verified in the browser). Here we check the styling that hook drives.
  it("styles a covered drawer to scale back and step toward its edge", async () => {
    render(<Nested />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Open inner" }));
    await screen.findByRole("dialog", { name: "Inner" });
    expect(content(0).className).toContain(
      "data-nested-drawer-open:scale-[0.96]",
    );
    expect(content(0).className).toContain(
      "data-nested-drawer-open:-translate-y-3",
    );
  });

  it("only the first drawer dims the page; nested backdrops stay clear", async () => {
    render(<Nested />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Open inner" }));
    await screen.findByRole("dialog", { name: "Inner" });
    const backdrops = document.querySelectorAll("[data-slot=drawer-backdrop]");
    expect(backdrops).toHaveLength(2);
    expect((backdrops[0] as HTMLElement).className).toContain("bg-black/32");
    expect((backdrops[1] as HTMLElement).className).not.toContain(
      "bg-black/32",
    );
    expect((backdrops[1] as HTMLElement).className).not.toContain(
      "backdrop-blur",
    );
  });
});

function MenuDrawer({
  onPick = () => {},
  onToggle = () => {},
  onSort = () => {},
}: {
  onPick?: () => void;
  onToggle?: (checked: boolean) => void;
  onSort?: (value: string) => void;
}) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Open</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Menu</DrawerTitle>
        </DrawerHeader>
        <DrawerMenu>
          <DrawerMenuGroupLabel>Song</DrawerMenuGroupLabel>
          <DrawerClose asChild>
            <DrawerMenuItem onClick={onPick}>Share</DrawerMenuItem>
          </DrawerClose>
          <DrawerMenuItem onClick={onPick} variant="destructive">
            Remove
          </DrawerMenuItem>
          <Drawer>
            <DrawerMenuTrigger>Add to playlist</DrawerMenuTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Playlists</DrawerTitle>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
          <DrawerMenuSeparator />
          <DrawerMenuCheckboxItem onCheckedChange={onToggle} variant="switch">
            Notifications
          </DrawerMenuCheckboxItem>
          <DrawerMenuCheckboxItem defaultChecked>
            Show lyrics
          </DrawerMenuCheckboxItem>
          <DrawerMenuRadioGroup defaultValue="artist" onValueChange={onSort}>
            <DrawerMenuRadioItem value="artist">Artist</DrawerMenuRadioItem>
            <DrawerMenuRadioItem value="album">Album</DrawerMenuRadioItem>
          </DrawerMenuRadioGroup>
        </DrawerMenu>
      </DrawerContent>
    </Drawer>
  );
}

describe("Drawer menu", () => {
  it("is a menu of items with a group label", async () => {
    render(<MenuDrawer />);
    await open();
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Share" })).toBeInTheDocument();
    expect(screen.getByText("Song")).toBeInTheDocument();
  });

  it("an item does not close the drawer unless wrapped in DrawerClose", async () => {
    const onPick = vi.fn();
    render(<MenuDrawer onPick={onPick} />);
    await open();
    await userEvent.click(screen.getByRole("menuitem", { name: "Remove" }));
    expect(onPick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("menuitem", { name: "Share" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("styles destructive items and gives items a touch-sized pointer target", async () => {
    render(<MenuDrawer />);
    await open();
    const remove = screen.getByRole("menuitem", { name: "Remove" });
    expect(remove.className).toContain("text-destructive-foreground");
    expect(remove.className).toContain("min-h-11");
    expect(remove.className).toContain("cursor-pointer");
  });

  it("opens a nested drawer from a trigger row with a mirrored chevron", async () => {
    render(<MenuDrawer />);
    await open();
    const trigger = screen.getByRole("button", { name: "Add to playlist" });
    expect(trigger.querySelector("svg")?.getAttribute("class")).toContain(
      "rtl:-scale-x-100",
    );
    await userEvent.click(trigger);
    expect(
      await screen.findByRole("dialog", { name: "Playlists" }),
    ).toBeInTheDocument();
  });

  it("checkbox items toggle, report changes and expose aria-checked", async () => {
    const onToggle = vi.fn();
    render(<MenuDrawer onToggle={onToggle} />);
    await open();
    const box = screen.getByRole("menuitemcheckbox", { name: "Notifications" });
    expect(box).toHaveAttribute("aria-checked", "false");
    await userEvent.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Show lyrics" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("radio items pick exactly one option", async () => {
    const onSort = vi.fn();
    render(<MenuDrawer onSort={onSort} />);
    await open();
    expect(
      screen.getByRole("menuitemradio", { name: "Artist" }),
    ).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Album" }));
    expect(onSort).toHaveBeenCalledWith("album");
    expect(
      screen.getByRole("menuitemradio", { name: "Album" }),
    ).toHaveAttribute("aria-checked", "true");
    expect(
      screen.getByRole("menuitemradio", { name: "Artist" }),
    ).toHaveAttribute("aria-checked", "false");
  });
});
