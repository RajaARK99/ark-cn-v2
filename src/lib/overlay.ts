/**
 * Shared arrow styling for floating overlays (Popover, Tooltip, Hover card).
 * Ark sizes the arrow with `--arrow-size` and fills the tip with `--arrow-background`;
 * the tip is a rotated square, so a top + start border always faces outward.
 */
export const overlayArrowClass =
  "[--arrow-size:10px] [--arrow-background:var(--popover)]";

export const overlayArrowTipClass = "border-t border-s border-border";
