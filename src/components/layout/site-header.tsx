import { Link } from "@tanstack/react-router";
import {
  DirectionSwitcher,
  ThemeSwitcher,
} from "@/components/shared/preference-switchers";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center justify-between gap-4">
        <nav
          aria-label="Main"
          className="flex items-center gap-4 text-sm font-medium"
        >
          <Link className="font-semibold" to="/">
            ark-cn
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/button"
          >
            Button
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <DirectionSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
