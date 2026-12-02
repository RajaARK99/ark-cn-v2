import { Link } from "@tanstack/react-router";
import {
  DirectionSwitcher,
  ThemeSwitcher,
} from "@/components/shared/preference-switchers";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-4 px-5">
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
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/forms"
          >
            Forms
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/controls"
          >
            Controls
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/select"
          >
            Select
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/combobox"
          >
            Combobox
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/overlays"
          >
            Overlays
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/navigation"
          >
            Navigation
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/sidebar"
          >
            Sidebar
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/feedback"
          >
            Feedback
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/display"
          >
            Display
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
