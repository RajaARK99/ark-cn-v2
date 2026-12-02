import { createListCollection, Listbox } from "@ark-ui/react/listbox";
import { useFilter } from "@ark-ui/react/locale";
import { SearchIcon } from "lucide-react";
import {
  type ComponentProps,
  Fragment,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "../dialog";
import { Kbd } from "../kbd";

export interface CommandItem {
  value: string;
  label: string;
  icon?: ReactNode;
  /** Hint shown at the end of the row, e.g. "⌘N". Display only. */
  shortcut?: string;
  /** Items sharing a `group` are listed under that heading. */
  group?: string;
  /** Extra words the search also matches. */
  keywords?: string[];
  disabled?: boolean;
  onSelect?: () => void;
}

export interface CommandProps
  extends Omit<ComponentProps<"div">, "onSelect" | "children"> {
  items: readonly CommandItem[];
  placeholder?: string;
  emptyText?: string;
  /** Accessible name for the search field. */
  inputLabel?: string;
  /** Called after an item is chosen (also runs the item's own `onSelect`). */
  onSelect?: (item: CommandItem) => void;
}

/**
 * Searchable list of actions. Arrow keys move, Enter runs the highlighted item,
 * typing filters by label and `keywords`. Use `CommandDialog` for the ⌘K palette.
 */
export function Command({
  items,
  placeholder = "Type a command or search...",
  emptyText = "No results found.",
  inputLabel = "Search commands",
  onSelect,
  className,
  ...props
}: CommandProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      query
        ? items.filter((item) =>
            [item.label, ...(item.keywords ?? [])].some((text) =>
              contains(text, query),
            ),
          )
        : items,
    [items, query, contains],
  );
  const collection = useMemo(
    () =>
      createListCollection({
        isItemDisabled: (item: CommandItem) => item.disabled ?? false,
        items: [...filtered],
      }),
    [filtered],
  );
  const groups = useMemo(() => {
    const map = new Map<string | undefined, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group);
      if (list) list.push(item);
      else map.set(item.group, [item]);
    }
    return [...map];
  }, [filtered]);

  function choose(value: string) {
    const item = items.find((candidate) => candidate.value === value);
    if (!item || item.disabled) return;
    item.onSelect?.();
    onSelect?.(item);
  }

  return (
    <div
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-[inherit] text-popover-foreground",
        className,
      )}
      data-slot="command"
      {...props}
    >
      <Listbox.Root
        className="flex min-h-0 flex-col"
        collection={collection}
        // Selection is an action, not state: keep nothing checked.
        onSelect={({ value }) => choose(value)}
        selectionMode="single"
        value={[]}
      >
        <div className="flex items-center gap-2 border-b px-3">
          <SearchIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <Listbox.Input
            aria-expanded
            aria-label={inputLabel}
            autoHighlight
            autoComplete="off"
            autoFocus
            className="h-11 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground/72 sm:h-10 sm:text-sm"
            data-slot="command-input"
            role="combobox"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            spellCheck={false}
            value={query}
          />
        </div>
        <Listbox.Content
          className="max-h-80 overflow-y-auto p-1 outline-none"
          data-slot="command-list"
        >
          <Listbox.Empty className="px-2 py-6 text-center text-muted-foreground text-sm">
            {emptyText}
          </Listbox.Empty>
          {groups.map(([group, groupItems]) => {
            const rows = groupItems.map((item) => (
              <Listbox.Item
                className="flex min-h-9 cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-8 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:shrink-0"
                data-slot="command-item"
                item={item}
                key={item.value}
              >
                {item.icon}
                <Listbox.ItemText className="min-w-0 flex-1 truncate">
                  {item.label}
                </Listbox.ItemText>
                {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
              </Listbox.Item>
            ));
            return group === undefined ? (
              <Fragment key="__ungrouped">{rows}</Fragment>
            ) : (
              <Listbox.ItemGroup data-slot="command-group" key={group}>
                <Listbox.ItemGroupLabel className="px-2 py-1.5 font-medium text-muted-foreground text-xs">
                  {group}
                </Listbox.ItemGroupLabel>
                {rows}
              </Listbox.ItemGroup>
            );
          })}
        </Listbox.Content>
      </Listbox.Root>
    </div>
  );
}

export interface CommandDialogProps extends Omit<CommandProps, "className"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible title of the dialog (visually hidden). */
  title?: string;
  /**
   * Open/close with Cmd+key or Ctrl+key (e.g. `"k"`). Registered while mounted.
   * Leave undefined to control `open` yourself.
   */
  hotkey?: string;
}

/** `Command` in a dialog, closed automatically after an item is chosen. */
export function CommandDialog({
  open,
  onOpenChange,
  title = "Command palette",
  hotkey,
  onSelect,
  ...props
}: CommandDialogProps) {
  useEffect(() => {
    if (!hotkey) return;
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === hotkey?.toLowerCase()
      ) {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hotkey, open, onOpenChange]);

  return (
    <Dialog onOpenChange={(d) => onOpenChange(d.open)} open={open}>
      <DialogContent
        className="max-w-xl overflow-hidden"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <Command
          onSelect={(item) => {
            onSelect?.(item);
            onOpenChange(false);
          }}
          {...props}
        />
      </DialogContent>
    </Dialog>
  );
}
