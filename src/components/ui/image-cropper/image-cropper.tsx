import {
  ImageCropper as ArkImageCropper,
  type useImageCropper,
} from "@ark-ui/react/image-cropper";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Crop an image by dragging the selection or its handles; the wheel and pinch change the zoom.
 * `aspectRatio` locks the shape (1 for a square, 16 / 9 ...), `shape="circle"` crops a round avatar;
 * `zoom`, `minZoom`, `maxZoom`, `rotation`, `flip` and `fixedCropArea` come from Ark.
 * To read the result, create `const cropper = useImageCropper(...)`, pass it as `cropper`
 * and call `cropper.getCroppedImage({ type: "image/png" })`. Arrow keys nudge the selection.
 */
export function ImageCropper({
  src,
  alt,
  shape = "rectangle",
  cropper,
  className,
  viewportClassName,
  ...props
}: Omit<
  ComponentProps<typeof ArkImageCropper.Root>,
  "children" | "cropShape"
> & {
  src: string;
  /** Describe the picture. */
  alt: string;
  shape?: "rectangle" | "circle";
  /** The value of `useImageCropper()`, to read the cropped result from outside. */
  cropper?: ReturnType<typeof useImageCropper>;
  viewportClassName?: string;
}) {
  const body = (
    <ArkImageCropper.Viewport
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-lg bg-muted",
        viewportClassName,
      )}
    >
      <ArkImageCropper.Image
        alt={alt}
        className="pointer-events-none absolute inset-0 size-full select-none object-contain backface-hidden"
        src={src}
      />
      <ArkImageCropper.Selection className="box-content cursor-move border-2 border-white/60 shadow-[0_0_0_9999px_rgb(0_0_0/0.5)] outline-none focus-visible:border-primary data-[shape=circle]:rounded-full data-[dragging]:cursor-grabbing">
        {ArkImageCropper.handles.map((position) => (
          <ArkImageCropper.Handle
            className="absolute flex size-3.5 touch-none items-center justify-center data-[position=bottom-left]:cursor-nesw-resize data-[position=bottom-right]:cursor-nwse-resize data-[position=top-left]:cursor-nwse-resize data-[position=top-right]:cursor-nesw-resize data-[position=bottom]:cursor-ns-resize data-[position=top]:cursor-ns-resize data-[position=left]:cursor-ew-resize data-[position=right]:cursor-ew-resize"
            key={position}
            position={position}
          >
            <div className="size-1.5 rounded-full bg-white shadow ring-1 ring-black/30" />
          </ArkImageCropper.Handle>
        ))}
        <ArkImageCropper.Grid
          axis="horizontal"
          className="pointer-events-none absolute inset-x-0 top-1/3 bottom-1/3 border-white/40 border-y opacity-0 transition-opacity data-[dragging]:opacity-100 data-[panning]:opacity-100"
        />
        <ArkImageCropper.Grid
          axis="vertical"
          className="pointer-events-none absolute inset-y-0 right-1/3 left-1/3 border-white/40 border-x opacity-0 transition-opacity data-[dragging]:opacity-100 data-[panning]:opacity-100"
        />
      </ArkImageCropper.Selection>
    </ArkImageCropper.Viewport>
  );
  const rootClass = cn("w-full max-w-lg", className);
  if (cropper) {
    return (
      <ArkImageCropper.RootProvider
        className={rootClass}
        data-slot="image-cropper"
        value={cropper}
      >
        {body}
      </ArkImageCropper.RootProvider>
    );
  }
  return (
    <ArkImageCropper.Root
      className={rootClass}
      cropShape={shape}
      data-slot="image-cropper"
      {...props}
    >
      {body}
    </ArkImageCropper.Root>
  );
}
