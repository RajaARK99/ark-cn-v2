import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { Button, ButtonGroup } from "@/components/ui/button";
import type { Direction, Theme } from "@/lib/preferences";
import { usePreferences } from "./preferences-provider";

const themes: { value: Theme; label: string; icon: typeof SunIcon }[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = usePreferences();
  return (
    <ButtonGroup aria-label="Theme">
      {themes.map(({ value, label, icon: Icon }) => (
        <Button
          aria-label={label}
          aria-pressed={theme === value}
          className={theme === value ? "bg-accent" : undefined}
          key={value}
          onClick={() => setTheme(value)}
          size="icon-sm"
          title={label}
          variant="outline"
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </ButtonGroup>
  );
}

const directions: { value: Direction; label: string }[] = [
  { value: "ltr", label: "LTR" },
  { value: "rtl", label: "RTL" },
];

export function DirectionSwitcher() {
  const { direction, setDirection } = usePreferences();
  return (
    <ButtonGroup aria-label="Text direction">
      {directions.map(({ value, label }) => (
        <Button
          aria-pressed={direction === value}
          className={direction === value ? "bg-accent" : undefined}
          key={value}
          onClick={() => setDirection(value)}
          size="sm"
          variant="outline"
        >
          {label}
        </Button>
      ))}
    </ButtonGroup>
  );
}
