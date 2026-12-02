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
          className="flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap [scrollbar-width:none] text-sm font-medium"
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
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/data"
          >
            Data
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/dates"
          >
            Dates
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/content"
          >
            Content
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/layout"
          >
            Layout
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/more"
          >
            More
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/carousel"
          >
            Carousel
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/widgets"
          >
            Widgets
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/tour"
          >
            Tour
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/cropper"
          >
            Cropper
          </Link>
          <Link
            activeProps={{ className: "text-foreground" }}
            className="text-muted-foreground"
            to="/docs/toc"
          >
            Contents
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
