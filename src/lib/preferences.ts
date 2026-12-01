export type Theme = "light" | "dark" | "system";
export type Direction = "ltr" | "rtl";

export const THEME_KEY = "ark-cn-theme";
export const DIR_KEY = "ark-cn-dir";

/** Runs before hydration (inlined in <head>) to avoid theme/direction flicker. */
export const preferencesScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("${THEME_KEY}")||"system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);r.classList.toggle("dark",d);var dir=localStorage.getItem("${DIR_KEY}")==="rtl"?"rtl":"ltr";r.dir=dir;r.lang=dir==="rtl"?"ar":"en"}catch(e){}})()`;

export function readStored<T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T,
): T {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value as T) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage unavailable (private mode); preference lasts for this session only
  }
}
