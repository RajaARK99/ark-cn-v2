import { LocaleProvider } from "@ark-ui/react/locale";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DIR_KEY,
  type Direction,
  readStored,
  THEME_KEY,
  type Theme,
  writeStored,
} from "@/lib/preferences";

interface PreferencesValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  direction: Direction;
  setDirection: (direction: Direction) => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

const THEMES = ["light", "dark", "system"] as const;
const DIRECTIONS = ["ltr", "rtl"] as const;

function applyTheme(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [direction, setDirectionState] = useState<Direction>("ltr");

  // Read persisted values after mount so server and first client render match.
  useEffect(() => {
    setThemeState(readStored(THEME_KEY, THEMES, "system"));
    setDirectionState(readStored(DIR_KEY, DIRECTIONS, "ltr"));
  }, []);

  useEffect(() => {
    applyTheme(theme);
    if (theme !== "system") return;
    const query = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = direction === "rtl" ? "ar" : "en";
  }, [direction]);

  const setTheme = useCallback((next: Theme) => {
    writeStored(THEME_KEY, next);
    setThemeState(next);
  }, []);

  const setDirection = useCallback((next: Direction) => {
    writeStored(DIR_KEY, next);
    setDirectionState(next);
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, direction, setDirection }),
    [theme, setTheme, direction, setDirection],
  );

  return (
    <PreferencesContext.Provider value={value}>
      <LocaleProvider locale={direction === "rtl" ? "ar-SA" : "en-US"}>
        {children}
      </LocaleProvider>
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx)
    throw new Error("usePreferences must be used inside <PreferencesProvider>");
  return ctx;
}
