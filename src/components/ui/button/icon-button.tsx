import type { ReactNode } from "react";
import { Button, type ButtonProps } from "./button";

export interface IconButtonProps
  extends Omit<ButtonProps, "size" | "children" | "aria-label"> {
  /** Required: an icon-only button has no visible text. */
  "aria-label": string;
  size?: "icon-xs" | "icon-sm" | "icon" | "icon-lg";
  /** The icon. Give it `aria-hidden="true"`. */
  children: ReactNode;
}

export function IconButton({ size = "icon", ...props }: IconButtonProps) {
  return <Button size={size} {...props} />;
}
