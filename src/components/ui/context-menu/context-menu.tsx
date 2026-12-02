import { Menu as ArkMenu } from "@ark-ui/react/menu";
import type { ComponentProps } from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubTrigger,
} from "../dropdown-menu";

/** Same menu as `DropdownMenu`, opened by right-click (or long-press on touch) on a `ContextMenuTrigger`. */
export const ContextMenu = DropdownMenu;
export const ContextMenuContent = DropdownMenuContent;
export const ContextMenuItem = DropdownMenuItem;
export const ContextMenuCheckboxItem = DropdownMenuCheckboxItem;
export const ContextMenuRadioGroup = DropdownMenuRadioGroup;
export const ContextMenuRadioItem = DropdownMenuRadioItem;
export const ContextMenuGroup = DropdownMenuGroup;
export const ContextMenuLabel = DropdownMenuLabel;
export const ContextMenuSeparator = DropdownMenuSeparator;
export const ContextMenuShortcut = DropdownMenuShortcut;
export const ContextMenuSubTrigger = DropdownMenuSubTrigger;

/** The region that responds to right-click. Renders a `div` (use `asChild` to change it). */
export function ContextMenuTrigger(
  props: ComponentProps<typeof ArkMenu.ContextTrigger>,
) {
  return <ArkMenu.ContextTrigger data-slot="context-menu-trigger" {...props} />;
}
