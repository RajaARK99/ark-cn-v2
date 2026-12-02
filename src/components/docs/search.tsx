import { useNavigate } from "@tanstack/react-router";
import { FileTextIcon, HashIcon, SearchIcon } from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CommandDialog, type CommandItem } from "@/components/ui/command";
import { searchIndex } from "./nav";

interface SearchValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SearchContext = createContext<SearchValue>({
  open: false,
  setOpen: () => {},
});

export const useDocsSearch = () => useContext(SearchContext);

/** Cmd/Ctrl+K search over every docs page and example section. Mount once near the root. */
export function DocsSearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const index = useMemo(() => searchIndex(), []);

  const items: CommandItem[] = useMemo(
    () =>
      index.map((entry) => ({
        group: entry.group,
        icon: entry.hash ? (
          <HashIcon aria-hidden="true" />
        ) : (
          <FileTextIcon aria-hidden="true" />
        ),
        keywords: entry.keywords,
        label: entry.label,
        value: entry.value,
      })),
    [index],
  );

  const onSelect = useCallback(
    (item: CommandItem) => {
      const entry = index.find((e) => e.value === item.value);
      if (!entry) {
        return;
      }
      navigate({
        hash: entry.hash,
        to: `/docs/${entry.slug}` as string,
      } as never);
    },
    [index, navigate],
  );

  const value = useMemo(() => ({ open, setOpen }), [open]);

  return (
    <SearchContext.Provider value={value}>
      {children}
      <CommandDialog
        emptyText="Nothing found."
        hotkey="k"
        items={items}
        onOpenChange={setOpen}
        onSelect={onSelect}
        open={open}
        placeholder="Search components and examples…"
        title="Search the docs"
      />
    </SearchContext.Provider>
  );
}

/** Header button that opens the search. */
export function SearchButton() {
  const { setOpen } = useDocsSearch();
  return (
    <button
      aria-label="Search docs"
      className="inline-flex size-8 cursor-pointer items-center justify-center gap-2 rounded-lg border border-input bg-background text-muted-foreground text-sm outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring sm:w-full sm:max-w-64 sm:justify-start sm:px-3"
      onClick={() => setOpen(true)}
      type="button"
    >
      <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className="hidden flex-1 truncate text-start sm:inline">
        Search docs…
      </span>
      <kbd className="hidden rounded border bg-muted px-1.5 font-mono text-[10px] sm:inline">
        Ctrl K
      </kbd>
    </button>
  );
}
