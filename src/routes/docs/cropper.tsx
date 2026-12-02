import { createFileRoute } from "@tanstack/react-router";
import {
  FlipHorizontalIcon,
  FlipVerticalIcon,
  RotateCcwIcon,
  RotateCwIcon,
  UploadIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ImageCropper, useImageCropper } from "@/components/ui/image-cropper";
import { SegmentedControl } from "@/components/ui/segmented-control";

export const Route = createFileRoute("/docs/cropper")({
  component: CropperDocs,
});

function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

const sampleImage = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs><rect width="960" height="540" fill="url(#s)"/><circle cx="720" cy="150" r="60" fill="#fff7ed"/><path d="M0 540V380l160-120 140 90 180-170 200 200 140-80 140 100v140z" fill="#4c1d95"/><path d="M0 540V430l200-80 180 70 200-90 180 90v140z" fill="#1e1b4b"/><text x="40" y="70" font-family="sans-serif" font-size="44" font-weight="700" fill="#fff">TOP LEFT</text><text x="620" y="510" font-family="sans-serif" font-size="44" font-weight="700" fill="#fff">BOTTOM RIGHT</text></svg>`,
)}`;

type Flip = { horizontal: boolean; vertical: boolean };

/**
 * One cropper with optional controls. Each example below uses it with different options.
 */
function Studio({
  aspectRatio,
  shape = "rectangle",
  fixedCropArea = false,
  minZoom = 1,
  maxZoom = 3,
  rotate = false,
  upload = false,
  pickRatio = false,
  src = sampleImage,
}: {
  aspectRatio?: number;
  shape?: "rectangle" | "circle";
  fixedCropArea?: boolean;
  minZoom?: number;
  maxZoom?: number;
  rotate?: boolean;
  upload?: boolean;
  pickRatio?: boolean;
  src?: string;
}) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [flip, setFlip] = useState<Flip>({
    horizontal: false,
    vertical: false,
  });
  const [ratio, setRatio] = useState("16:9");
  const [image, setImage] = useState(src);
  const [result, setResult] = useState<string | null>(null);
  const file = useRef<HTMLInputElement | null>(null);

  const ratios: Record<string, number | undefined> = {
    "1:1": 1,
    "3:4": 3 / 4,
    "4:3": 4 / 3,
    "16:9": 16 / 9,
    free: undefined,
  };
  const effectiveRatio = pickRatio
    ? ratios[ratio]
    : (aspectRatio ?? (shape === "circle" ? 1 : undefined));

  const cropper = useImageCropper({
    aspectRatio: effectiveRatio,
    cropShape: shape,
    fixedCropArea,
    flip,
    maxZoom,
    minZoom,
    onFlipChange: (d) => setFlip(d.flip),
    onRotationChange: (d) => setRotation(d.rotation),
    onZoomChange: (d) => setZoom(d.zoom),
    rotation,
    zoom,
  });

  return (
    <div className="flex max-w-lg flex-col gap-3">
      {pickRatio && (
        <SegmentedControl
          aria-label="Aspect ratio"
          onValueChange={(d) => setRatio(d.value ?? "16:9")}
          options={Object.keys(ratios).map((r) => ({ label: r, value: r }))}
          size="sm"
          value={ratio}
        />
      )}
      <ImageCropper
        alt="Sample landscape"
        cropper={cropper}
        key={`${image}-${pickRatio ? ratio : ""}`}
        src={image}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(minZoom, z - 0.25))}
          size="icon-sm"
          variant="outline"
        >
          <ZoomOutIcon aria-hidden="true" />
        </Button>
        <span className="w-12 text-center text-sm tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <Button
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(maxZoom, z + 0.25))}
          size="icon-sm"
          variant="outline"
        >
          <ZoomInIcon aria-hidden="true" />
        </Button>
        {rotate && (
          <>
            <Button
              aria-label="Rotate left"
              onClick={() => setRotation((r) => (r + 270) % 360)}
              size="icon-sm"
              variant="outline"
            >
              <RotateCcwIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label="Rotate right"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              size="icon-sm"
              variant="outline"
            >
              <RotateCwIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label="Flip horizontally"
              aria-pressed={flip.horizontal}
              onClick={() =>
                setFlip((f) => ({ ...f, horizontal: !f.horizontal }))
              }
              size="icon-sm"
              variant={flip.horizontal ? "secondary" : "outline"}
            >
              <FlipHorizontalIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label="Flip vertically"
              aria-pressed={flip.vertical}
              onClick={() => setFlip((f) => ({ ...f, vertical: !f.vertical }))}
              size="icon-sm"
              variant={flip.vertical ? "secondary" : "outline"}
            >
              <FlipVerticalIcon aria-hidden="true" />
            </Button>
          </>
        )}
        {upload && (
          <>
            <input
              accept="image/*"
              aria-label="Choose an image"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setImage(URL.createObjectURL(f));
                  setResult(null);
                  setZoom(1);
                }
              }}
              ref={file}
              type="file"
            />
            <Button
              onClick={() => file.current?.click()}
              size="sm"
              variant="outline"
            >
              <UploadIcon aria-hidden="true" />
              Choose image
            </Button>
          </>
        )}
        <Button
          onClick={async () => {
            const out = await cropper.getCroppedImage({ type: "image/png" });
            if (typeof out === "string") {
              setResult(out);
            } else if (out) {
              setResult(URL.createObjectURL(out));
            }
          }}
          size="sm"
        >
          Crop
        </Button>
      </div>
      {result && (
        <img
          alt="Cropped result"
          className={
            shape === "circle"
              ? "size-24 rounded-full border object-cover"
              : "max-h-32 w-auto rounded-md border"
          }
          height={128}
          src={result}
          width={200}
        />
      )}
    </div>
  );
}

function CropperDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Image cropper</h1>
      <p className="mt-2 text-muted-foreground">
        Drag the selection or its handles; zoom with the wheel, a pinch or the
        buttons; arrow keys nudge the box. Read the result with{" "}
        <code>useImageCropper()</code> and{" "}
        <code>cropper.getCroppedImage()</code>.
      </p>

      <Example
        id="free"
        note="No aspectRatio: the box can take any shape."
        title="Free-form"
      >
        <Studio />
      </Example>
      <Example id="wide" note="aspectRatio={16 / 9}" title="16:9">
        <Studio aspectRatio={16 / 9} />
      </Example>
      <Example id="square" note="aspectRatio={1}" title="Square">
        <Studio aspectRatio={1} />
      </Example>
      <Example id="classic" note="aspectRatio={4 / 3}" title="4:3">
        <Studio aspectRatio={4 / 3} />
      </Example>
      <Example id="portrait" note="aspectRatio={3 / 4}" title="Portrait 3:4">
        <Studio aspectRatio={3 / 4} />
      </Example>
      <Example
        id="circle"
        note='cropShape="circle" crops a round avatar (the ratio is 1:1).'
        title="Round avatar"
      >
        <Studio shape="circle" />
      </Example>
      <Example
        id="fixed"
        note="fixedCropArea: the box stays put and you move the image underneath it."
        title="Fixed crop area"
      >
        <Studio aspectRatio={1} fixedCropArea />
      </Example>
      <Example
        id="rotate"
        note="Controlled rotation and flip."
        title="Rotate and flip"
      >
        <Studio aspectRatio={16 / 9} rotate />
      </Example>
      <Example
        id="zoom-limits"
        note="minZoom and maxZoom bound the zoom (here 1x to 5x)."
        title="Zoom limits"
      >
        <Studio aspectRatio={1} maxZoom={5} />
      </Example>
      <Example
        id="ratio-picker"
        note="Switch the aspect ratio with a segmented control."
        title="Aspect ratio picker"
      >
        <Studio pickRatio />
      </Example>
      <Example
        id="upload"
        note="Choose a picture from your computer, then crop it. Nothing is uploaded; it stays in the browser."
        title="Your own image"
      >
        <Studio aspectRatio={1} rotate upload />
      </Example>
    </main>
  );
}
