import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarIcon,
  CopyIcon,
  FileIcon,
  FolderIcon,
  InfoIcon,
  PencilIcon,
  SettingsIcon,
  Trash2Icon,
  UserIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Command, CommandDialog } from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SimpleTooltip,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const Route = createFileRoute("/docs/overlays")({
  component: OverlaysDocs,
});

function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

function SideSheet({
  side,
  variant,
}: {
  side: "start" | "end" | "top" | "bottom";
  variant?: "default" | "straight" | "inset";
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{side}</Button>
      </SheetTrigger>
      <SheetContent side={side} variant={variant}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you are done.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="Ada Lovelace" type="text" />
          </Field>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

const commandItems = [
  {
    group: "Suggestions",
    icon: <CalendarIcon />,
    label: "Calendar",
    value: "calendar",
  },
  {
    group: "Suggestions",
    icon: <FolderIcon />,
    label: "Open project",
    shortcut: "⌘O",
    value: "open",
  },
  {
    group: "Suggestions",
    icon: <FileIcon />,
    keywords: ["document", "create"],
    label: "New file",
    shortcut: "⌘N",
    value: "new",
  },
  { group: "Settings", icon: <UserIcon />, label: "Profile", value: "profile" },
  {
    group: "Settings",
    icon: <SettingsIcon />,
    label: "Preferences",
    shortcut: "⌘,",
    value: "prefs",
  },
  {
    disabled: true,
    group: "Settings",
    label: "Billing (soon)",
    value: "billing",
  },
];

function SimpleDrawer({
  position,
  variant,
}: {
  position: "start" | "end" | "top" | "bottom";
  variant: "default" | "straight" | "inset";
}) {
  return (
    <Drawer position={position}>
      <DrawerTrigger asChild>
        <Button variant="outline">{position}</Button>
      </DrawerTrigger>
      <DrawerContent
        showCloseButton={position === "start" || position === "end"}
        variant={variant}
      >
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>
            {variant} variant, {position} edge.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="Ada Lovelace" type="text" />
          </Field>
        </DrawerPanel>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>Save</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function MobileMenuDrawer() {
  const [notifications, setNotifications] = useState(true);
  const [sort, setSort] = useState("artist");
  const [picked, setPicked] = useState("none");
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Library</DrawerTitle>
          <DrawerDescription>Picked: {picked}</DrawerDescription>
        </DrawerHeader>
        <DrawerMenu>
          <DrawerMenuGroup>
            <DrawerMenuGroupLabel>Song</DrawerMenuGroupLabel>
            <DrawerClose asChild>
              <DrawerMenuItem onClick={() => setPicked("Share")}>
                <CopyIcon aria-hidden="true" />
                Share
              </DrawerMenuItem>
            </DrawerClose>
            <Drawer>
              <DrawerMenuTrigger>
                <FolderIcon aria-hidden="true" />
                Add to playlist
              </DrawerMenuTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Add to playlist</DrawerTitle>
                </DrawerHeader>
                <DrawerMenu>
                  {["Road trip", "Focus", "Workout"].map((name) => (
                    <DrawerClose asChild key={name}>
                      <DrawerMenuItem onClick={() => setPicked(name)}>
                        {name}
                      </DrawerMenuItem>
                    </DrawerClose>
                  ))}
                </DrawerMenu>
              </DrawerContent>
            </Drawer>
          </DrawerMenuGroup>
          <DrawerMenuSeparator />
          <DrawerMenuCheckboxItem
            checked={notifications}
            onCheckedChange={setNotifications}
            variant="switch"
          >
            Notifications
          </DrawerMenuCheckboxItem>
          <DrawerMenuSeparator />
          <DrawerMenuGroup>
            <DrawerMenuGroupLabel>Sort by</DrawerMenuGroupLabel>
            <DrawerMenuRadioGroup onValueChange={setSort} value={sort}>
              <DrawerMenuRadioItem value="artist">Artist</DrawerMenuRadioItem>
              <DrawerMenuRadioItem value="album">Album</DrawerMenuRadioItem>
              <DrawerMenuRadioItem value="title">Title</DrawerMenuRadioItem>
            </DrawerMenuRadioGroup>
          </DrawerMenuGroup>
          <DrawerMenuSeparator />
          <DrawerClose asChild>
            <DrawerMenuItem
              onClick={() => setPicked("Remove")}
              variant="destructive"
            >
              <Trash2Icon aria-hidden="true" />
              Remove from library
            </DrawerMenuItem>
          </DrawerClose>
        </DrawerMenu>
      </DrawerContent>
    </Drawer>
  );
}

function OverlaysDocs() {
  const [bookmarks, setBookmarks] = useState(true);
  const [urls, setUrls] = useState(false);
  const [person, setPerson] = useState("pedro");
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [lastAction, setLastAction] = useState("none");

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Overlays</h1>
      <p className="mt-2 text-muted-foreground">
        Dialog, Alert dialog, Sheet, Drawer, Popover, Tooltip, Hover card,
        Dropdown menu, Context menu and Command palette.
      </p>

      <Example id="dialog" title="Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit profile</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you are done.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input defaultValue="Ada Lovelace" type="text" />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>Save changes</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog onOpenChange={(d) => setOpen(d.open)} open={open}>
          <DialogTrigger asChild>
            <Button variant="outline">
              Controlled ({open ? "open" : "closed"})
            </Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Controlled dialog</DialogTitle>
              <DialogDescription>
                No X button; close it from the footer or press Esc.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter variant="bare">
              <Button onClick={() => setOpen(false)}>Done</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Example>

      <Example
        id="alert-dialog"
        title="Alert dialog"
        note="Needs an answer: no X, clicking outside does nothing."
      >
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive-outline">Delete account</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => setLastAction("account deleted")}
                variant="destructive"
              >
                Delete account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <span className="text-muted-foreground text-sm">
          Last action: {lastAction}
        </span>
      </Example>

      <Example
        id="sheet"
        title="Sheet"
        note="Slides in from an edge. start/end follow the page direction."
      >
        {(["end", "start", "top", "bottom"] as const).map((side) => (
          <SideSheet key={side} side={side} />
        ))}
      </Example>

      <Example
        id="sheet-inset"
        title="Sheet (inset)"
        note="variant=&quot;inset&quot;: floats away from the edge with rounded corners on larger screens."
      >
        {(["end", "start", "top", "bottom"] as const).map((side) => (
          <SideSheet key={side} side={side} variant="inset" />
        ))}
      </Example>

      <Example
        id="sheet-straight"
        title="Sheet (straight)"
        note="variant=&quot;straight&quot;: no rounded corners on top and bottom sheets."
      >
        {(["top", "bottom"] as const).map((side) => (
          <SideSheet key={side} side={side} variant="straight" />
        ))}
      </Example>

      <Example
        id="drawer"
        title="Drawer"
        note="Drag the handle (or swipe) to dismiss. Position and variant are independent."
      >
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Bottom (default)</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move goal</DrawerTitle>
              <DrawerDescription>
                Set your daily activity goal.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
              <DrawerClose asChild>
                <Button>Submit</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>

      <Example
        id="drawer-inset"
        title="Inset variant"
        note="Floats away from the edge on larger screens (resize below 640px to see it attach)."
      >
        {(["end", "start", "top", "bottom"] as const).map((position) => (
          <SimpleDrawer key={position} position={position} variant="inset" />
        ))}
      </Example>

      <Example
        id="drawer-straight"
        title="Straight variant"
        note="No rounded corners."
      >
        {(["end", "start", "top", "bottom"] as const).map((position) => (
          <SimpleDrawer key={position} position={position} variant="straight" />
        ))}
      </Example>

      <Example
        id="drawer-scrollable"
        title="Scrollable content"
        note="Dragging on the list scrolls it; drag the handle or the header to dismiss."
      >
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Scrollable content</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Terms of service</DrawerTitle>
              <DrawerDescription>
                Scroll to read the whole text.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerPanel>
              {Array.from({ length: 24 }, (_, i) => (
                <p className="mb-3 text-sm" key={String(i)}>
                  {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit. Sed do eiusmod tempor incididunt ut labore et dolore
                  magna aliqua.
                </p>
              ))}
            </DrawerPanel>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button>I agree</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>

      <Example
        id="drawer-nested"
        title="Nested drawers"
        note="Open a drawer from inside another. The one behind scales back."
      >
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open nested drawers</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Account</DrawerTitle>
              <DrawerDescription>
                Manage your account settings.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerPanel>
              <Drawer>
                <DrawerTrigger asChild>
                  <Button className="w-full" variant="outline">
                    Security settings
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Security</DrawerTitle>
                    <DrawerDescription>
                      Two-step verification and sessions.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerPanel>
                    <Drawer>
                      <DrawerTrigger asChild>
                        <Button className="w-full" variant="outline">
                          Recovery codes
                        </Button>
                      </DrawerTrigger>
                      <DrawerContent>
                        <DrawerHeader>
                          <DrawerTitle>Recovery codes</DrawerTitle>
                          <DrawerDescription>
                            Keep these somewhere safe.
                          </DrawerDescription>
                        </DrawerHeader>
                        <DrawerFooter>
                          <DrawerClose asChild>
                            <Button variant="outline">Close</Button>
                          </DrawerClose>
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  </DrawerPanel>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <Button variant="outline">Back</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </DrawerPanel>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button>Done</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Example>

      <Example
        id="drawer-snap"
        title="Snap points"
        note="Bottom drawers rest at 50% or 100% of the screen height."
      >
        <Drawer defaultSnapPoint={0.5} snapPoints={[0.5, 1]}>
          <DrawerTrigger asChild>
            <Button variant="outline">With snap points</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Snap points</DrawerTitle>
              <DrawerDescription>
                Drag the handle up to expand, down to collapse or dismiss.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerPanel>
              {Array.from({ length: 12 }, (_, i) => (
                <p className="mb-3 text-sm" key={String(i)}>
                  Item {i + 1}
                </p>
              ))}
            </DrawerPanel>
          </DrawerContent>
        </Drawer>
      </Example>

      <Example
        id="drawer-menu"
        title="Mobile menu"
        note="Menu rows with a nested drawer, checkboxes, switches and radios."
      >
        <MobileMenuDrawer />
      </Example>

      <Example id="popover" title="Popover">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Open popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>
              Set the dimensions for the layer.
            </PopoverDescription>
            <Field className="mt-3">
              <FieldLabel>Width</FieldLabel>
              <Input defaultValue="100%" type="text" />
            </Field>
          </PopoverContent>
        </Popover>
      </Example>

      <Example
        id="tooltip"
        title="Tooltip"
        note="Hover or keyboard-focus the button."
      >
        <SimpleTooltip content="Add to library">
          <Button aria-label="Add to library" size="icon" variant="outline">
            <InfoIcon aria-hidden="true" />
          </Button>
        </SimpleTooltip>
        <SimpleTooltip
          content="Copied to clipboard on click"
          positioning={{ placement: "right" }}
        >
          <Button variant="outline">Right</Button>
        </SimpleTooltip>
      </Example>

      <Example id="hover-card" title="Hover card">
        <HoverCard>
          <HoverCardTrigger asChild>
            <a className="underline underline-offset-4" href="#hover-card">
              @ark-cn
            </a>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="font-semibold text-sm">@ark-cn</p>
            <p className="text-muted-foreground text-sm">
              A component library built on Ark UI, Tailwind v4 and TanStack
              Start.
            </p>
          </HoverCardContent>
        </HoverCard>
      </Example>

      <Example
        id="popover-arrow"
        title="Popover with arrow"
        note="showArrow on PopoverContent; placement via positioning on the root."
      >
        {(["top", "right", "bottom", "left"] as const).map((placement) => (
          <Popover key={placement} positioning={{ placement }}>
            <PopoverTrigger asChild>
              <Button variant="outline">{placement}</Button>
            </PopoverTrigger>
            <PopoverContent showArrow>
              <PopoverTitle>Arrow ({placement})</PopoverTitle>
              <PopoverDescription>
                The arrow points at the trigger.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </Example>

      <Example
        id="tooltip-arrow"
        title="Tooltip with arrow"
        note="showArrow on TooltipContent. Hover or focus each button."
      >
        {(["top", "right", "bottom", "left"] as const).map((placement) => (
          <Tooltip key={placement} positioning={{ placement }}>
            <TooltipTrigger asChild>
              <Button variant="outline">{placement}</Button>
            </TooltipTrigger>
            <TooltipContent showArrow>
              Tooltip on the {placement}
            </TooltipContent>
          </Tooltip>
        ))}
      </Example>

      <Example id="hover-card-arrow" title="Hover card with arrow">
        <HoverCard>
          <HoverCardTrigger asChild>
            <a
              className="underline underline-offset-4"
              href="#hover-card-arrow"
            >
              @ark-cn
            </a>
          </HoverCardTrigger>
          <HoverCardContent showArrow>
            <p className="font-semibold text-sm">@ark-cn</p>
            <p className="text-muted-foreground text-sm">
              A component library built on Ark UI.
            </p>
          </HoverCardContent>
        </HoverCard>
      </Example>

      <Example id="dropdown-menu" title="Dropdown menu">
        <DropdownMenu onSelect={({ value }) => setLastAction(value)}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuItem value="profile">
                <UserIcon aria-hidden="true" />
                Profile
                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem value="settings">
                <SettingsIcon aria-hidden="true" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem disabled value="billing">
                Billing
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={bookmarks}
              onCheckedChange={setBookmarks}
              value="bookmarks"
            >
              Show bookmarks
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={urls}
              onCheckedChange={setUrls}
              value="urls"
            >
              Show full URLs
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup
              onValueChange={({ value }) => setPerson(value)}
              value={person}
            >
              <DropdownMenuLabel>People</DropdownMenuLabel>
              <DropdownMenuRadioItem value="pedro">Pedro</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="colm">Colm</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenu>
              <DropdownMenuSubTrigger>More tools</DropdownMenuSubTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem value="save-page">
                  Save page as…
                </DropdownMenuItem>
                <DropdownMenuItem value="devtools">
                  Developer tools
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="logout" variant="destructive">
              <Trash2Icon aria-hidden="true" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="text-muted-foreground text-sm">
          Selected: {lastAction} · bookmarks {String(bookmarks)} · {person}
        </span>
      </Example>

      <Example
        id="context-menu"
        title="Context menu"
        note="Right-click the box."
      >
        <ContextMenu>
          <ContextMenuTrigger className="flex h-32 w-72 items-center justify-center rounded-xl border border-dashed text-muted-foreground text-sm">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem value="copy">
              <CopyIcon aria-hidden="true" />
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem value="rename">
              <PencilIcon aria-hidden="true" />
              Rename
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem value="delete" variant="destructive">
              <Trash2Icon aria-hidden="true" />
              Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>

      <Example
        id="command"
        title="Command"
        note="Inline list, and the palette: press Ctrl/Cmd+K."
      >
        <div className="w-full max-w-md rounded-xl border">
          <Command
            items={commandItems}
            onSelect={(item) => setLastAction(`command: ${item.label}`)}
          />
        </div>
        <Button onClick={() => setPaletteOpen(true)} variant="outline">
          Open palette
        </Button>
        <CommandDialog
          hotkey="k"
          items={commandItems}
          onOpenChange={setPaletteOpen}
          onSelect={(item) => setLastAction(`palette: ${item.label}`)}
          open={paletteOpen}
        />
      </Example>
    </main>
  );
}
