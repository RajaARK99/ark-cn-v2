import { Link } from "@tanstack/react-router";
import { SearchButton } from "@/components/docs/search";
import {
  DirectionSwitcher,
  ThemeSwitcher,
} from "@/components/shared/preference-switchers";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 h-14 border-b bg-background/80 backdrop-blur">
      <div className="flex h-full items-center gap-2 px-3 sm:gap-3 sm:px-5">
        <nav
          aria-label="Main"
          className="flex shrink-0 items-center gap-4 font-medium text-sm"
        >
          <Link className="font-semibold" to="/">
            ark-cn
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="hidden text-muted-foreground sm:inline"
            to="/docs"
          >
            Docs
          </Link>
        </nav>
        <div className="flex flex-1 justify-end sm:justify-center">
          <SearchButton />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <DirectionSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
