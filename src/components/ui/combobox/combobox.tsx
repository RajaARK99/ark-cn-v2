import {
  Combobox as ArkCombobox,
  createListCollection,
} from "@ark-ui/react/combobox";
import { useFilter } from "@ark-ui/react/locale";
import { Portal } from "@ark-ui/react/portal";
import { CheckIcon, ChevronsUpDownIcon, SearchIcon, XIcon } from "lucide-react";
import {
  type ComponentProps,
  Fragment,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { Badge } from "../badge";
import { Button } from "../button";
import {
  type InputSize,
  inputFieldClass,
  inputShellClass,
  inputSizeClass,
} from "../input";
import { selectTriggerIconClassName, selectTriggerVariants } from "../select";

export interface ComboboxItem {
  label: string;
  value: string;
  disabled?: boolean;
  /** Items sharing a `group` are listed under that heading. */
  group?: string;
}

export type ComboboxRootProps = Omit<
  ComponentProps<typeof ArkCombobox.Root<ComboboxItem>>,
  "collection" | "children"
>;

export interface ComboboxProps extends ComboboxRootProps {
  /** Options. Filtered client-side by the typed text (case/accent-insensitive "contains"). */
  items: readonly ComboboxItem[];
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyText?: string;
  size?: InputSize;
  /** Icon or text before the input, e.g. a search icon. */
  startAddon?: ReactNode;
  /** Show the clear (x) button while there is a value. Default true for single, false for multiple. */
  clearable?: boolean;
  /** Show the chevron button that opens the list. Default true, except `multiple` chips. */
  showTrigger?: boolean;
  /**
   * With `multiple`: show picks as removable `chips` (default) or a compact
   * `count` badge such as "3 selected". Backspace in the empty input removes the last pick.
   */
  display?: "chips" | "count";
  /** Prefix for each chip's remove button name (`Remove Apple`). Chips mode only. */
  removeLabel?: string;
  /** Text for the count badge. Count mode only. Default: `3 selected`. */
  countLabel?: (count: number) => string;
  /** Accessible names for the icon buttons. */
  clearLabel?: string;
  triggerLabel?: string;
  /**
   * `input` (default): the field you type in is the control.
   * `button`: a select-like button shows the value, and the search field sits inside the popup.
   */
  trigger?: "input" | "button";
  /** Placeholder of the search field inside the popup (`trigger="button"` only). */
  searchPlaceholder?: string;
}

/**
 * Builds the collection that follows the typed text. Only real typing filters:
 * selecting an item or reopening shows the full list again.
 */
export function useComboboxItems(
  items: readonly ComboboxItem[],
  onInputValueChange?: ComboboxRootProps["onInputValueChange"],
) {
  const { contains } = useFilter({ sensitivity: "base" });
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => (query ? items.filter((item) => contains(item.label, query)) : items),
    [items, query, contains],
  );
  const collection = useMemo(
    () => createListCollection({ items: [...filtered] }),
    [filtered],
  );
  const handleInputValueChange: NonNullable<
    ComboboxRootProps["onInputValueChange"]
  > = (details) => {
    setQuery(details.reason === "input-change" ? details.inputValue : "");
    onInputValueChange?.(details);
  };
  return {
    collection,
    handleInputValueChange,
    resetQuery: () => setQuery(""),
  };
}

function groupItems(items: readonly ComboboxItem[]) {
  const groups = new Map<string | undefined, ComboboxItem[]>();
  for (const item of items) {
    const list = groups.get(item.group);
    if (list) list.push(item);
    else groups.set(item.group, [item]);
  }
  return [...groups];
}

/** Portalled popup with the option list, group headings and the empty state. */
export function ComboboxPopup({
  items,
  emptyText = "No results.",
  header,
  label,
}: {
  items: readonly ComboboxItem[];
  emptyText?: string;
  /** Content above the list, e.g. a search field. Makes the popup a dialog with a scrolling list. */
  header?: ReactNode;
  /** Accessible name of the popup (needed when it has a `header`). */
  label?: string;
}) {
  const options = (
    <>
      <ArkCombobox.Empty className="px-2 py-3 text-center text-muted-foreground text-sm">
        {emptyText}
      </ArkCombobox.Empty>
      {groupItems(items).map(([group, groupItems]) =>
        group === undefined ? (
          <Fragment key="__ungrouped">
            {groupItems.map((item) => (
              <ComboboxOption item={item} key={item.value} />
            ))}
          </Fragment>
        ) : (
          <ArkCombobox.ItemGroup data-slot="combobox-group" key={group}>
            <ArkCombobox.ItemGroupLabel
              className="px-2 py-1.5 font-medium text-muted-foreground text-xs"
              data-slot="combobox-group-label"
            >
              {group}
            </ArkCombobox.ItemGroupLabel>
            {groupItems.map((item) => (
              <ComboboxOption item={item} key={item.value} />
            ))}
          </ArkCombobox.ItemGroup>
        ),
      )}
    </>
  );
  return (
    <Portal>
      <ArkCombobox.Positioner className="z-50" data-slot="combobox-positioner">
        <ArkCombobox.Content
          aria-label={label}
          className={cn(
            "relative min-w-(--reference-width) rounded-lg border bg-popover not-dark:bg-clip-padding text-foreground shadow-lg/5 outline-none",
            header
              ? "flex max-h-(--available-height) flex-col overflow-hidden"
              : "max-h-[min(var(--available-height),18rem)] overflow-y-auto p-1",
          )}
          data-slot="combobox-content"
        >
          {header ? (
            <>
              {header}
              <ArkCombobox.List
                className="max-h-64 min-h-0 flex-1 overflow-y-auto p-1 outline-none"
                data-slot="combobox-list"
              >
                {options}
              </ArkCombobox.List>
            </>
          ) : (
            options
          )}
        </ArkCombobox.Content>
      </ArkCombobox.Positioner>
    </Portal>
  );
}

export function ComboboxOption({
  item,
  className,
}: {
  item: ComboboxItem;
  className?: string;
}) {
  return (
    <ArkCombobox.Item
      className={cn(
        "grid min-h-8 cursor-pointer grid-cols-[minmax(0,1fr)_1rem] items-center gap-2 rounded-sm py-1 ps-2 pe-2 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="combobox-item"
      item={item}
    >
      <ArkCombobox.ItemText className="wrap-anywhere col-start-1 min-w-0">
        {item.label}
      </ArkCombobox.ItemText>
      <ArkCombobox.ItemIndicator className="col-start-2">
        <CheckIcon aria-hidden="true" />
      </ArkCombobox.ItemIndicator>
    </ArkCombobox.Item>
  );
}

function ComboboxField({
  items,
  placeholder,
  emptyText,
  size = "default",
  startAddon,
  clearable,
  showTrigger,
  display = "chips",
  removeLabel = "Remove",
  countLabel = (count) => `${count} selected`,
  clearLabel = "Clear",
  triggerLabel = "Toggle options",
  className,
  onInputValueChange,
  trigger: _trigger,
  searchPlaceholder: _searchPlaceholder,
  ...props
}: ComboboxProps) {
  const { collection, handleInputValueChange } = useComboboxItems(
    items,
    onInputValueChange,
  );
  const multiple = props.multiple === true;
  const chips = multiple && display === "chips";
  const withClear = clearable ?? !multiple;
  const withTrigger = showTrigger ?? !chips;

  return (
    <ArkCombobox.Root
      className={cn("flex w-full flex-col gap-2", className)}
      closeOnSelect={!multiple}
      collection={collection}
      data-slot="combobox"
      onInputValueChange={handleInputValueChange}
      openOnClick
      {...props}
    >
      <ArkCombobox.Context>
        {(combobox) => {
          const count = combobox.value.length;
          function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
            // Ark has no built-in "Backspace removes the last pick"; add it for multiple.
            if (
              multiple &&
              event.key === "Backspace" &&
              combobox.inputValue === "" &&
              count > 0
            ) {
              combobox.setValue(combobox.value.slice(0, -1));
            }
          }
          return (
            <ArkCombobox.Control
              className={cn(
                inputShellClass,
                "items-center",
                chips &&
                  "min-h-8.5 flex-wrap gap-1 p-[calc(--spacing(1)-1px)] sm:min-h-7.5",
              )}
            >
              {startAddon != null && (
                <span
                  className={cn(
                    "flex shrink-0 items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
                    chips ? "ps-2" : "ps-[calc(--spacing(3)-1px)]",
                  )}
                  data-slot="combobox-start-addon"
                >
                  {startAddon}
                </span>
              )}
              {chips &&
                items
                  .filter((item) => combobox.value.includes(item.value))
                  .map((item) => (
                    <span
                      className="inline-flex h-6 items-center gap-1 rounded-sm bg-secondary ps-2 pe-1 font-medium text-secondary-foreground text-xs"
                      data-slot="combobox-chip"
                      key={item.value}
                    >
                      {item.label}
                      <button
                        aria-label={`${removeLabel} ${item.label}`}
                        className="inline-flex size-4 cursor-pointer items-center justify-center rounded-xs outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring"
                        onClick={() =>
                          combobox.setValue(
                            combobox.value.filter((v) => v !== item.value),
                          )
                        }
                        tabIndex={-1}
                        type="button"
                      >
                        <XIcon aria-hidden="true" className="size-3" />
                      </button>
                    </span>
                  ))}
              <ArkCombobox.Input
                className={cn(
                  chips
                    ? "h-6 min-w-24 flex-1 bg-transparent px-1 text-base text-foreground outline-none placeholder:text-muted-foreground/72 disabled:opacity-64 sm:text-sm"
                    : cn(
                        inputFieldClass,
                        inputSizeClass[size],
                        "min-w-0 flex-1",
                      ),
                  !chips && startAddon != null && "ps-2",
                  !chips && "pe-1",
                )}
                data-slot="combobox-input"
                onKeyDown={onKeyDown}
                placeholder={chips && count > 0 ? undefined : placeholder}
              />
              {multiple && display === "count" && count > 0 && (
                <Badge
                  className="shrink-0"
                  data-slot="combobox-count"
                  size="lg"
                  variant="secondary"
                >
                  {countLabel(count)}
                </Badge>
              )}
              {withClear && (
                <ArkCombobox.ClearTrigger asChild>
                  <Button
                    aria-label={clearLabel}
                    className="my-auto"
                    size="icon-xs"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </ArkCombobox.ClearTrigger>
              )}
              {withTrigger && (
                <ArkCombobox.Trigger asChild>
                  <Button
                    aria-label={triggerLabel}
                    className="my-auto me-1"
                    size="icon-xs"
                    variant="ghost"
                  >
                    <ChevronsUpDownIcon aria-hidden="true" />
                  </Button>
                </ArkCombobox.Trigger>
              )}
            </ArkCombobox.Control>
          );
        }}
      </ArkCombobox.Context>
      <ComboboxPopup emptyText={emptyText} items={collection.items} />
    </ArkCombobox.Root>
  );
}

/** Select-like button; the search field lives inside the popup. */
function ComboboxButton({
  items,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText,
  size = "default",
  startAddon,
  className,
  onInputValueChange,
  onOpenChange,
  trigger: _trigger,
  display: _display,
  clearable: _clearable,
  showTrigger: _showTrigger,
  removeLabel: _removeLabel,
  countLabel: _countLabel,
  clearLabel: _clearLabel,
  triggerLabel: _triggerLabel,
  ...props
}: ComboboxProps) {
  const { collection, handleInputValueChange, resetQuery } = useComboboxItems(
    items,
    onInputValueChange,
  );
  const [text, setText] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Highlight the first match while there is search text, so "type, Enter" picks it.
  // Ark's own autohighlight does not run when the input lives inside the popup.
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const firstMatch = collection.firstValue ?? null;
  useEffect(() => {
    setHighlighted(text ? firstMatch : null);
  }, [text, firstMatch]);
  const multiple = props.multiple === true;

  return (
    <ArkCombobox.Root
      className={cn("flex w-full flex-col gap-2", className)}
      closeOnSelect={!multiple}
      collection={collection}
      composite={false}
      data-slot="combobox"
      highlightedValue={highlighted}
      inputValue={text}
      onHighlightChange={(details) => setHighlighted(details.highlightedValue)}
      onInputValueChange={(details) => {
        setText(details.inputValue);
        handleInputValueChange(details);
      }}
      onOpenChange={(details) => {
        // Start every open with an empty search; the chosen value shows on the button.
        if (!details.open) {
          setText("");
          resetQuery();
          // The search field unmounts with the popup, so hand focus back to the button
          // (unless the user clicked somewhere else on purpose).
          if (details.reason !== "interact-outside") {
            window.setTimeout(() => buttonRef.current?.focus(), 0);
          }
        }
        onOpenChange?.(details);
      }}
      selectionBehavior="clear"
      {...props}
    >
      <ArkCombobox.Control className="flex w-full">
        <ArkCombobox.Context>
          {(combobox) => {
            const picked = items.filter((item) =>
              combobox.value.includes(item.value),
            );
            const first = picked[0];
            const label = first
              ? picked.length > 1
                ? `${first.label} (+${picked.length - 1} more)`
                : first.label
              : undefined;
            return (
              // Ark labels the trigger "Toggle suggestions", which would hide the visible value.
              // An empty label is ignored, so the button is named by its text.
              <ArkCombobox.Trigger aria-label="" asChild>
                <button
                  className={cn(
                    selectTriggerVariants({ size }),
                    "cursor-pointer",
                  )}
                  data-slot="combobox-button"
                  // Ark marks the trigger tabindex=-1 (the input is normally the stop); here the
                  // button is the only stop until the popup opens, so it must be tabbable.
                  tabIndex={0}
                  onKeyDown={(event) => {
                    // Like a select: arrow keys open the popup (Enter and Space already do).
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      combobox.setOpen(true);
                    }
                  }}
                  ref={buttonRef}
                  type="button"
                >
                  <span
                    className={cn(
                      "flex-1 truncate",
                      !label && "text-muted-foreground/72",
                    )}
                    data-placeholder-shown={label ? undefined : ""}
                  >
                    {label ?? placeholder}
                  </span>
                  <ChevronsUpDownIcon
                    aria-hidden="true"
                    className={selectTriggerIconClassName}
                  />
                </button>
              </ArkCombobox.Trigger>
            );
          }}
        </ArkCombobox.Context>
      </ArkCombobox.Control>
      <ComboboxPopup
        emptyText={emptyText}
        header={
          <div className="border-b p-2" data-slot="combobox-search">
            <div
              className={cn(
                inputShellClass,
                "items-center rounded-md before:rounded-[calc(var(--radius-md)-1px)]",
              )}
            >
              <span
                className="flex shrink-0 items-center ps-[calc(--spacing(3)-1px)] text-muted-foreground [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4"
                data-slot="combobox-start-addon"
              >
                {startAddon ?? <SearchIcon aria-hidden="true" />}
              </span>
              <ArkCombobox.Input
                autoComplete="off"
                className={cn(inputFieldClass, "min-w-0 flex-1 ps-2")}
                data-slot="combobox-input"
                placeholder={searchPlaceholder}
              />
            </div>
          </div>
        }
        items={collection.items}
        label={placeholder}
      />
    </ArkCombobox.Root>
  );
}

/**
 * Searchable select: type to filter, then pick. Add `multiple` for several picks
 * (chips or a count badge); `invalid`, `disabled` and `readOnly` come from Ark.
 * With `trigger="button"` it looks like a Select and the search field opens inside the popup.
 */
export function Combobox(props: ComboboxProps) {
  return props.trigger === "button" ? (
    <ComboboxButton {...props} />
  ) : (
    <ComboboxField {...props} />
  );
}
