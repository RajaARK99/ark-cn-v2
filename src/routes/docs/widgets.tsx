import { createFileRoute } from "@tanstack/react-router";
import {
  CodeIcon,
  FileIcon,
  FileTextIcon,
  ImageIcon,
  MenuIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  SunIcon,
  XIcon,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CircularSlider,
  CircularSliderValue,
} from "@/components/ui/circular-slider";
import { CopyButton, CopyField } from "@/components/ui/clipboard";
import { ColorPicker, parseColor } from "@/components/ui/color-picker";
import { FloatingPanel } from "@/components/ui/floating-panel";
import { Input } from "@/components/ui/input";
import { JsonTree } from "@/components/ui/json-tree";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";
import { QrCode } from "@/components/ui/qr-code";
import { SignaturePad } from "@/components/ui/signature-pad";
import { Swap } from "@/components/ui/swap";
import { Timer } from "@/components/ui/timer";
import { type TreeNode, TreeView } from "@/components/ui/tree-view";

export const Route = createFileRoute("/docs/widgets")({
  component: WidgetsDocs,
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

function Group({ title }: { title: string }) {
  return (
    <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">{title}</h2>
  );
}

/* ------------------------------------------------------------------ Tree */

const files: TreeNode[] = [
  {
    children: [
      {
        children: [
          { id: "src/components/button.tsx", name: "button.tsx" },
          { id: "src/components/dialog.tsx", name: "dialog.tsx" },
          { id: "src/components/styles.css", name: "styles.css" },
        ],
        id: "src/components",
        name: "components",
      },
      { id: "src/index.ts", name: "index.ts" },
      { id: "src/app.tsx", name: "app.tsx" },
    ],
    id: "src",
    name: "src",
  },
  {
    children: [
      { id: "public/logo.svg", name: "logo.svg" },
      { id: "public/hero.png", name: "hero.png" },
    ],
    id: "public",
    name: "public",
  },
  { id: "package.json", name: "package.json" },
  { disabled: true, id: "secrets.env", name: "secrets.env (locked)" },
  { id: "readme.md", name: "README.md" },
];

const branchIds = (nodes: TreeNode[]): string[] =>
  nodes.flatMap((n) => (n.children ? [n.id, ...branchIds(n.children)] : []));

/** Keeps nodes whose name matches, or that contain a match. */
function filterTree(nodes: TreeNode[], q: string): TreeNode[] {
  if (!q) return nodes;
  return nodes.flatMap((n) => {
    const kids = n.children ? filterTree(n.children, q) : undefined;
    if (n.name.toLowerCase().includes(q.toLowerCase()) || kids?.length) {
      return [{ ...n, children: n.children ? kids : undefined }];
    }
    return [];
  });
}

function iconFor(node: TreeNode, expanded: boolean): ReactNode {
  if (node.children) {
    return <span aria-hidden="true">{expanded ? "📂" : "📁"}</span>;
  }
  if (/\.(png|svg|jpg)$/.test(node.name)) {
    return <ImageIcon aria-hidden="true" className="text-info-foreground" />;
  }
  if (/\.(tsx?|css)$/.test(node.name)) {
    return <CodeIcon aria-hidden="true" className="text-warning-foreground" />;
  }
  if (/\.(md|json)$/.test(node.name)) {
    return <FileTextIcon aria-hidden="true" />;
  }
  return <FileIcon aria-hidden="true" />;
}

function SelectedTree() {
  const [selected, setSelected] = useState<string[]>(["src/app.tsx"]);
  return (
    <div className="flex flex-col gap-2">
      <TreeView
        defaultExpandedValue={["src"]}
        label="Project files"
        nodes={files}
        onSelectionChange={(d) => setSelected(d.selectedValue)}
        selectedValue={selected}
      />
      <p className="text-muted-foreground text-sm">
        Selected: {selected.join(", ") || "none"}
      </p>
    </div>
  );
}

function ControlledTree() {
  const [expanded, setExpanded] = useState<string[]>(["src"]);
  const all = useMemo(() => branchIds(files), []);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button onClick={() => setExpanded(all)} size="sm" variant="outline">
          Expand all
        </Button>
        <Button onClick={() => setExpanded([])} size="sm" variant="outline">
          Collapse all
        </Button>
      </div>
      <TreeView
        expandedValue={expanded}
        label="Controlled"
        nodes={files}
        onExpandedChange={(d) => setExpanded(d.expandedValue)}
      />
    </div>
  );
}

function CheckTree() {
  const [checked, setChecked] = useState<string[]>(["public/logo.svg"]);
  return (
    <div className="flex flex-col gap-2">
      <TreeView
        checkable
        checkedValue={checked}
        defaultExpandedValue={["public", "src"]}
        label="Export which files?"
        nodes={files}
        onCheckedChange={(d) => setChecked(d.checkedValue)}
      />
      <p className="text-muted-foreground text-sm">
        Checked: {checked.join(", ") || "none"}
      </p>
    </div>
  );
}

function SearchTree() {
  const [q, setQ] = useState("");
  const nodes = useMemo(() => filterTree(files, q), [q]);
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Input
        aria-label="Filter files"
        onChange={(e) => setQ(e.target.value)}
        placeholder="Filter files…"
        type="search"
        value={q}
      />
      {nodes.length === 0 ? (
        <p className="text-muted-foreground text-sm">No files match.</p>
      ) : (
        <TreeView
          defaultExpandedValue={branchIds(files)}
          key={q}
          nodes={nodes}
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------- Marquee */

const logos = [
  "Acme",
  "Globex",
  "Initech",
  "Umbrella",
  "Hooli",
  "Stark",
  "Wayne",
];

function LogoItems() {
  return (
    <>
      {logos.map((n) => (
        <MarqueeItem key={n}>
          <span className="rounded-md bg-muted px-4 py-2 font-medium text-sm">
            {n}
          </span>
        </MarqueeItem>
      ))}
    </>
  );
}

function ControlledMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <Button
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        size="sm"
        variant="outline"
      >
        {paused ? (
          <PlayIcon aria-hidden="true" />
        ) : (
          <PauseIcon aria-hidden="true" />
        )}
        {paused ? "Play" : "Pause"}
      </Button>
      <Marquee
        aria-label="Partners"
        className="rounded-lg border py-3"
        onPauseChange={(d) => setPaused(d.paused)}
        paused={paused}
        spacing="2rem"
      >
        <LogoItems />
      </Marquee>
    </div>
  );
}

const quotes = [
  ["Ada", "Best component library I have used."],
  ["Grace", "Accessible out of the box."],
  ["Linus", "Tiny, fast and well tested."],
  ["Alan", "The docs are a joy."],
];

/* ----------------------------------------------------------- Colour picker */

const swatches = [
  "#ef4444",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#111827",
  "#ffffff",
];

function ControlledColor() {
  const [color, setColor] = useState(parseColor("#6366f1"));
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ColorPicker
        alpha
        eyeDropper
        label="Accent colour"
        onValueChange={(d) => setColor(d.value)}
        swatches={swatches}
        value={color}
      />
      <div
        className="flex h-24 w-40 items-center justify-center rounded-lg border font-medium text-sm"
        style={{ background: color.toString("css"), color: "#fff" }}
      >
        Preview
      </div>
      <p className="text-muted-foreground text-sm">
        hexa: <code className="text-foreground">{color.toString("hexa")}</code>
        <br />
        css: <code className="text-foreground">{color.toString("css")}</code>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------- QR */

const qrThemes: { name: string; color: string; background: string }[] = [
  { background: "#ffffff", color: "#000000", name: "Classic" },
  { background: "#0f172a", color: "#f8fafc", name: "Inverted" },
  { background: "#fef3c7", color: "#b45309", name: "Amber" },
  { background: "#dcfce7", color: "#166534", name: "Green" },
  { background: "#e0e7ff", color: "#3730a3", name: "Indigo" },
  { background: "#fce7f3", color: "#9d174d", name: "Rose" },
];

function LiveQr() {
  const [value, setValue] = useState("https://ark-cn.dev");
  const [color, setColor] = useState(parseColor("#111827"));
  const [bg, setBg] = useState(parseColor("#ffffff"));
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex w-72 flex-col gap-4">
        <label className="flex flex-col gap-1.5 font-medium text-sm">
          Text or link
          <Input onChange={(e) => setValue(e.target.value)} value={value} />
        </label>
        <ColorPicker
          label="Code colour"
          onValueChange={(d) => setColor(d.value)}
          swatches={["#111827", "#1d4ed8", "#166534", "#9d174d", "#b45309"]}
          value={color}
        />
        <ColorPicker
          label="Background"
          onValueChange={(d) => setBg(d.value)}
          swatches={["#ffffff", "#fef3c7", "#dcfce7", "#e0e7ff", "#fce7f3"]}
          value={bg}
        />
      </div>
      <QrCode
        background={bg.toString("hex")}
        color={color.toString("hex")}
        downloadName="custom-qr"
        label={`QR code for ${value}`}
        size={176}
        value={value || " "}
      />
    </div>
  );
}

/* --------------------------------------------------------- Circular slider */

function ControlledAngle() {
  const [angle, setAngle] = useState(45);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <CircularSlider
        label="Gradient angle"
        onValueChange={(d) => setAngle(d.value)}
        value={angle}
      >
        <CircularSliderValue />
      </CircularSlider>
      <div
        className="size-24 rounded-lg border"
        style={{
          background: `linear-gradient(${angle}deg, var(--primary), transparent)`,
        }}
      />
      <p className="text-sm">
        {angle > 180 ? "More than 180°" : "180° or less"}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------- Signature */

function SignatureDemo() {
  const [url, setUrl] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <SignaturePad
        label="Sign below"
        onDrawEnd={(d) => d.getDataUrl("image/png").then(setUrl)}
      />
      {url && (
        <img
          alt="Your signature"
          className="h-16 w-fit rounded-md border bg-white p-1"
          height={64}
          src={url}
          width={200}
        />
      )}
    </div>
  );
}

function SwapDemo() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        aria-label={dark ? "Switch to light" : "Switch to dark"}
        aria-pressed={dark}
        onClick={() => setDark((d) => !d)}
        size="icon"
        variant="outline"
      >
        <Swap
          off={<SunIcon aria-hidden="true" />}
          on={<MoonIcon aria-hidden="true" />}
          swap={dark}
        />
      </Button>
      <Button
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen((o) => !o)}
        size="icon"
        variant="outline"
      >
        <Swap
          off={<MenuIcon aria-hidden="true" />}
          on={<XIcon aria-hidden="true" />}
          swap={open}
        />
      </Button>
      <Button
        aria-label={playing ? "Pause" : "Play"}
        onClick={() => setPlaying((p) => !p)}
        size="icon"
        variant="outline"
      >
        <Swap
          off={<PlayIcon aria-hidden="true" />}
          on={<PauseIcon aria-hidden="true" />}
          swap={playing}
        />
      </Button>
    </div>
  );
}

const sampleJson = {
  active: true,
  address: { city: "Anytown", state: "CA", zip: "12345" },
  age: 30,
  email: "john.doe@example.com",
  manager: null,
  name: "John Doe",
  scores: [98, 87.5, 92],
  tags: ["admin", "beta", "staff"],
};

/* ----------------------------------------------------------------- Page */

function WidgetsDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Widgets</h1>
      <p className="mt-2 text-muted-foreground">
        Tree view, Clipboard, QR code, Timer, Marquee, Circular slider,
        Signature pad, Colour picker, Tour, Floating panel, Image cropper, JSON
        tree, Table of contents and Swap.
      </p>

      <Group title="Tree view" />
      <Example
        id="tree"
        note="Arrow keys move, Right/Left open and close, Enter selects, typing jumps to a match."
        title="Basic (single selection)"
      >
        <SelectedTree />
      </Example>
      <Example
        id="tree-expanded"
        note="defaultExpandedValue opens branches at the start."
        title="Open by default"
      >
        <TreeView
          defaultExpandedValue={["src", "src/components", "public"]}
          label="Everything open"
          nodes={files}
        />
      </Example>
      <Example
        id="tree-controlled"
        note="expandedValue and onExpandedChange control the open branches."
        title="Expand and collapse all"
      >
        <ControlledTree />
      </Example>
      <Example
        id="tree-multi"
        note='selectionMode="multiple": Ctrl/Cmd+click adds to the selection.'
        title="Multiple selection"
      >
        <TreeView
          defaultExpandedValue={["src", "src/components"]}
          label="Pick files"
          nodes={files}
          selectionMode="multiple"
        />
      </Example>
      <Example
        id="tree-checks"
        note="checkable adds checkboxes. Checking a folder checks everything in it; a mixed box means some are checked."
        title="Checkboxes"
      >
        <CheckTree />
      </Example>
      <Example
        id="tree-icons"
        note="renderIcon picks an icon per node (here by file type)."
        title="Custom icons"
      >
        <TreeView
          defaultExpandedValue={["src", "src/components", "public"]}
          label="By file type"
          nodes={files}
          renderIcon={iconFor}
        />
      </Example>
      <Example
        id="tree-search"
        note="Filter the nodes you pass in; matching branches stay open."
        title="Searchable"
      >
        <SearchTree />
      </Example>
      <Example
        id="tree-disabled"
        note="A node with disabled: true cannot be selected (secrets.env above)."
        title="Disabled nodes"
      >
        <TreeView nodes={files.filter((n) => !n.children)} />
      </Example>

      <Group title="Clipboard" />
      <Example id="copy-button" title="Copy button">
        <div className="flex items-center gap-3">
          <code className="rounded-md bg-muted px-2 py-1 text-sm">
            bun add @ark-ui/react
          </code>
          <CopyButton value="bun add @ark-ui/react" />
        </div>
      </Example>
      <Example id="copy-field" title="Copy field">
        <CopyField label="Share link" value="https://ark-cn.dev/share/8f3a9c" />
      </Example>

      <Group title="QR code" />
      <Example id="qr" title="Basic">
        <QrCode label="QR code for ark-cn.dev" value="https://ark-cn.dev" />
      </Example>
      <Example
        id="qr-colors"
        note="color is the code, background is the page behind it. Keep strong contrast: dark on light or light on dark."
        title="Colours"
      >
        <div className="flex flex-wrap gap-6">
          {qrThemes.map((t) => (
            <div className="flex flex-col items-center gap-2" key={t.name}>
              <QrCode
                background={t.background}
                color={t.color}
                label={`${t.name} QR code`}
                size={112}
                value={`https://ark-cn.dev/${t.name.toLowerCase()}`}
              />
              <span className="text-muted-foreground text-xs">{t.name}</span>
            </div>
          ))}
        </div>
      </Example>
      <Example
        id="qr-gradient"
        note="gradient={[from, to]} paints the code with a diagonal gradient."
        title="Gradient"
      >
        <div className="flex flex-wrap gap-6">
          <QrCode
            gradient={["#ef4444", "#3b82f6"]}
            label="Red to blue QR code"
            size={128}
            value="https://ark-cn.dev/gradient-1"
          />
          <QrCode
            background="#0f172a"
            gradient={["#22d3ee", "#a78bfa"]}
            label="Cyan to violet QR code"
            size={128}
            value="https://ark-cn.dev/gradient-2"
          />
          <QrCode
            background="#fff7ed"
            gradient={["#f59e0b", "#be123c"]}
            label="Amber to rose QR code"
            size={128}
            value="https://ark-cn.dev/gradient-3"
          />
        </div>
      </Example>
      <Example
        id="qr-frame"
        note="rounded, padding (the quiet zone) and a transparent background."
        title="Frame and padding"
      >
        <div className="flex flex-wrap items-center gap-6">
          <QrCode
            label="Square corners"
            rounded={false}
            size={112}
            value="square"
          />
          <QrCode
            label="Roomy padding"
            padding={24}
            size={112}
            value="padding"
          />
          <QrCode
            background="transparent"
            color="currentColor"
            label="No frame"
            padding={0}
            rounded={false}
            size={112}
            value="transparent"
          />
        </div>
      </Example>
      <Example
        id="qr-logo"
        note="A logo in the middle (error correction rises to H) and a download button."
        title="Logo and download"
      >
        <QrCode
          color="#1d4ed8"
          downloadName="ark-cn"
          label="QR code with logo"
          overlay={
            <span className="flex size-10 items-center justify-center rounded-md bg-white font-bold text-blue-700 text-sm shadow">
              AC
            </span>
          }
          size={176}
          value="https://ark-cn.dev/with-logo"
        />
      </Example>
      <Example
        id="qr-sizes"
        note="size in pixels. Small codes need short values."
        title="Sizes"
      >
        <div className="flex flex-wrap items-end gap-6">
          {[64, 96, 128, 192].map((size) => (
            <QrCode
              key={size}
              label={`${size}px QR code`}
              padding={4}
              size={size}
              value="ark-cn"
            />
          ))}
        </div>
      </Example>
      <Example
        id="qr-ecc"
        note="encoding={{ ecc }}: L, M, Q or H. Higher levels survive more damage but need a denser pattern."
        title="Error correction"
      >
        <div className="flex flex-wrap gap-6">
          {(["L", "M", "Q", "H"] as const).map((ecc) => (
            <div className="flex flex-col items-center gap-2" key={ecc}>
              <QrCode
                encoding={{ ecc }}
                label={`Error correction ${ecc}`}
                size={96}
                value="https://ark-cn.dev/error-correction-demo"
              />
              <span className="text-muted-foreground text-xs">{ecc}</span>
            </div>
          ))}
        </div>
      </Example>
      <Example
        id="qr-content"
        note="Any text works: a link, a Wi-Fi login, a contact card."
        title="Other content"
      >
        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col items-center gap-2">
            <QrCode
              label="Wi-Fi QR code"
              size={112}
              value="WIFI:T:WPA;S:Guest;P:welcome123;;"
            />
            <span className="text-muted-foreground text-xs">Wi-Fi</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <QrCode
              label="Contact QR code"
              size={112}
              value={
                "BEGIN:VCARD\nVERSION:3.0\nFN:Ada Lovelace\nTEL:+441234567890\nEND:VCARD"
              }
            />
            <span className="text-muted-foreground text-xs">Contact</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <QrCode
              label="Email QR code"
              size={112}
              value="mailto:hello@ark-cn.dev"
            />
            <span className="text-muted-foreground text-xs">Email</span>
          </div>
        </div>
      </Example>
      <Example
        id="qr-live"
        note="Edit the text and pick colours with the colour picker; download the result."
        title="Live generator"
      >
        <LiveQr />
      </Example>

      <Group title="Timer" />
      <Example
        id="timer-countdown"
        note="Counts down from 5 minutes."
        title="Countdown"
      >
        <Timer autoStart controls countdown startMs={5 * 60 * 1000} />
      </Example>
      <Example id="timer-stopwatch" title="Stopwatch">
        <Timer controls units={["minutes", "seconds"]} />
      </Example>

      <Group title="Marquee" />
      <Example
        id="marquee"
        note="Edges fade; motion stops with prefers-reduced-motion."
        title="Logos"
      >
        <Marquee
          aria-label="Partners"
          className="rounded-lg border py-3"
          spacing="2rem"
        >
          <LogoItems />
        </Marquee>
      </Example>
      <Example
        id="marquee-reverse"
        note="reverse flips the direction; speed is in pixels per second."
        title="Reverse and speed"
      >
        <div className="flex flex-col gap-3">
          <Marquee
            aria-label="Slow"
            className="rounded-lg border py-3"
            speed={20}
            spacing="2rem"
          >
            <LogoItems />
          </Marquee>
          <Marquee
            aria-label="Fast, reversed"
            className="rounded-lg border py-3"
            reverse
            speed={120}
            spacing="2rem"
          >
            <LogoItems />
          </Marquee>
        </div>
      </Example>
      <Example
        id="marquee-pause"
        note="pauseOnInteraction pauses while you hover or focus the strip."
        title="Pause on hover"
      >
        <Marquee
          aria-label="Partners (pauses on hover)"
          className="rounded-lg border py-3"
          pauseOnInteraction
          spacing="2rem"
        >
          <LogoItems />
        </Marquee>
      </Example>
      <Example
        id="marquee-autofill"
        note="autoFill repeats a short list so the strip never shows a gap."
        title="Auto fill"
      >
        <Marquee
          aria-label="Few items"
          autoFill
          className="rounded-lg border py-3"
          spacing="2rem"
        >
          {logos.slice(0, 3).map((n) => (
            <MarqueeItem key={n}>
              <span className="rounded-md bg-muted px-4 py-2 font-medium text-sm">
                {n}
              </span>
            </MarqueeItem>
          ))}
        </Marquee>
      </Example>
      <Example
        id="marquee-loops"
        note="loopCount={2} scrolls twice then stops."
        title="Finite loops"
      >
        <Marquee
          aria-label="Two loops"
          className="rounded-lg border py-3"
          loopCount={2}
          spacing="2rem"
        >
          <LogoItems />
        </Marquee>
      </Example>
      <Example
        id="marquee-vertical"
        note='side="top" scrolls upward inside a fixed height.'
        title="Vertical"
      >
        <Marquee
          aria-label="Updates"
          className="h-48 w-64 rounded-lg border"
          side="top"
          spacing="0.75rem"
        >
          {[
            "Deploy finished",
            "New comment",
            "Invoice paid",
            "Build failed",
            "User signed up",
          ].map((n) => (
            <MarqueeItem className="px-4 py-1 text-sm" key={n}>
              {n}
            </MarqueeItem>
          ))}
        </Marquee>
      </Example>
      <Example
        id="marquee-noedge"
        note="fade={false} removes the edge gradients."
        title="Without edges"
      >
        <Marquee
          aria-label="Plain"
          className="rounded-lg border py-3"
          fade={false}
          spacing="2rem"
        >
          <LogoItems />
        </Marquee>
      </Example>
      <Example
        id="marquee-controlled"
        note="paused / onPauseChange give a play and pause button."
        title="Programmatic control"
      >
        <ControlledMarquee />
      </Example>
      <Example
        id="marquee-cards"
        note="Any content works, here testimonials in two opposite rows."
        title="Testimonials"
      >
        <div className="flex flex-col gap-3">
          {[false, true].map((reverse) => (
            <Marquee
              aria-label={reverse ? "Testimonials (reverse)" : "Testimonials"}
              key={String(reverse)}
              pauseOnInteraction
              reverse={reverse}
              spacing="1rem"
            >
              {quotes.map(([who, text]) => (
                <MarqueeItem key={who}>
                  <figure className="w-60 rounded-lg border bg-card p-3 text-sm">
                    <blockquote>{text}</blockquote>
                    <figcaption className="mt-2 text-muted-foreground text-xs">
                      {who}
                    </figcaption>
                  </figure>
                </MarqueeItem>
              ))}
            </Marquee>
          ))}
        </div>
      </Example>

      <Group title="Circular slider" />
      <Example
        id="circular"
        note="A ring with a filled arc. Drag the thumb or use the arrow keys."
        title="Basic"
      >
        <CircularSlider defaultValue={45} label="Angle">
          <CircularSliderValue />
        </CircularSlider>
      </Example>
      <Example id="circular-controlled" title="Controlled">
        <ControlledAngle />
      </Example>
      <Example id="circular-states" title="Disabled">
        <CircularSlider defaultValue={120} disabled label="Locked">
          <CircularSliderValue />
        </CircularSlider>
      </Example>
      <Example id="circular-size" note="size in pixels." title="Sizes">
        <div className="flex flex-wrap items-end gap-6">
          {[72, 120, 168].map((size) => (
            <CircularSlider
              aria-label={`Angle ${size}`}
              defaultValue={90}
              key={size}
              size={size}
            >
              <CircularSliderValue />
            </CircularSlider>
          ))}
        </div>
      </Example>
      <Example
        id="circular-thickness"
        note="thickness of the ring in pixels."
        title="Thickness"
      >
        <div className="flex flex-wrap items-end gap-6">
          {[3, 6, 12, 20].map((t) => (
            <CircularSlider
              aria-label={`Thickness ${t}`}
              defaultValue={200}
              key={t}
              size={120}
              thickness={t}
            >
              <CircularSliderValue />
            </CircularSlider>
          ))}
        </div>
      </Example>
      <Example
        id="circular-markers"
        note="markers draws 12 clock ticks."
        title="With markers"
      >
        <CircularSlider defaultValue={30} label="Clock face" markers size={140}>
          <CircularSliderValue />
        </CircularSlider>
      </Example>
      <Example
        id="circular-steps"
        note="step={15} with markersAtSteps puts a tick at every step and the thumb snaps to them."
        title="With step"
      >
        <CircularSlider
          defaultValue={90}
          label="15 degree steps"
          markersAtSteps
          size={140}
          step={15}
        >
          <CircularSliderValue />
        </CircularSlider>
      </Example>
      <Example
        id="circular-custom"
        note="markers={[0, 90, 180, 270]} for your own ticks."
        title="Custom markers"
      >
        <CircularSlider
          defaultValue={0}
          label="Quarter turns"
          markers={[0, 90, 180, 270]}
          size={140}
        >
          <CircularSliderValue />
        </CircularSlider>
      </Example>
      <Example
        id="circular-value"
        note="prefix and suffix wrap the number."
        title="Value text"
      >
        <div className="flex flex-wrap gap-8">
          <CircularSlider aria-label="Degrees" defaultValue={90}>
            <CircularSliderValue suffix=" °" />
          </CircularSlider>
          <CircularSlider aria-label="Rotate" defaultValue={270}>
            <CircularSliderValue prefix="rot " suffix="deg" />
          </CircularSlider>
        </div>
      </Example>

      <Group title="Signature pad" />
      <Example
        id="signature"
        note="Draw with the mouse, a finger or a pen."
        title="Basic"
      >
        <SignatureDemo />
      </Example>

      <Group title="Colour picker" />
      <Example id="color-basic" title="Basic">
        <ColorPicker defaultValue={parseColor("#eb5e41")} label="Colour" />
      </Example>
      <Example
        id="color-alpha"
        note="alpha adds an opacity slider and input."
        title="With opacity"
      >
        <ColorPicker
          alpha
          defaultValue={parseColor("rgba(99, 102, 241, 0.6)")}
          label="Overlay colour"
        />
      </Example>
      <Example
        id="color-channels"
        note="showChannels adds a button that switches the inputs between RGB, HSL and HSB."
        title="RGB, HSL and HSB inputs"
      >
        <ColorPicker
          alpha
          defaultValue={parseColor("hsl(190, 90%, 45%)")}
          label="Brand colour"
          showChannels
        />
      </Example>
      <Example
        id="color-swatches"
        note="swatches: preset colours under the sliders."
        title="Preset swatches"
      >
        <ColorPicker
          defaultValue={parseColor("#3b82f6")}
          label="Theme"
          swatches={swatches}
        />
      </Example>
      <Example
        id="color-swatches-only"
        note="showArea={false} and showSliders={false} leave just the presets, like a palette."
        title="Palette only"
      >
        <ColorPicker
          defaultValue={parseColor("#10b981")}
          label="Label colour"
          showArea={false}
          showSliders={false}
          swatches={swatches}
        />
      </Example>
      <Example
        id="color-eyedropper"
        note="eyeDropper adds a button to sample any colour on screen (Chromium browsers)."
        title="Eyedropper"
      >
        <ColorPicker
          defaultValue={parseColor("#f59e0b")}
          eyeDropper
          label="Sample a colour"
        />
      </Example>
      <Example
        id="color-wide"
        note="wideTrigger shows the colour as a bar; showInput={false} hides the hex field."
        title="Compact bar"
      >
        <ColorPicker
          defaultValue={parseColor("#8b5cf6")}
          label="Highlight"
          showInput={false}
          wideTrigger
        />
      </Example>
      <Example
        id="color-formats"
        note="Start from any CSS colour: hex, rgb(), hsl() or hsb()."
        title="Starting values"
      >
        <div className="flex flex-col gap-4">
          <ColorPicker defaultValue={parseColor("#ef4444")} label="Hex" />
          <ColorPicker
            defaultValue={parseColor("rgb(34, 197, 94)")}
            label="RGB"
          />
          <ColorPicker
            defaultValue={parseColor("hsl(262, 83%, 58%)")}
            label="HSL"
          />
        </div>
      </Example>
      <Example id="color-controlled" title="Controlled with a live preview">
        <ControlledColor />
      </Example>
      <Example id="color-states" title="Disabled and read-only">
        <div className="flex flex-col gap-4">
          <ColorPicker
            defaultValue={parseColor("#64748b")}
            disabled
            label="Disabled"
          />
          <ColorPicker
            defaultValue={parseColor("#64748b")}
            label="Read-only"
            readOnly
          />
        </div>
      </Example>

      <Group title="Tour" />
      <p className="mt-3 text-muted-foreground text-sm">
        Eight examples (product tour, onboarding, placements, floating tips,
        start at a step, modal, spotlight shape, hints) are on{" "}
        <a className="underline underline-offset-4" href="/docs/tour">
          /docs/tour
        </a>
        .
      </p>

      <Group title="Floating panel" />
      <Example
        id="floating"
        note="Drag by the header, resize from any edge, minimise (then restore), maximise or close."
        title="Inspector window"
      >
        <FloatingPanel
          defaultPosition={{ x: 240, y: 160 }}
          title="Inspector"
          trigger={<Button variant="outline">Open panel</Button>}
        >
          <p>
            Floating panels keep tools beside your work. Move this window out of
            the way.
          </p>
        </FloatingPanel>
      </Example>

      <Group title="Image cropper" />
      <p className="mt-3 text-muted-foreground text-sm">
        Eleven examples (free-form, ratios, round avatar, fixed area, rotate and
        flip, zoom limits, ratio picker, your own image) are on{" "}
        <a className="underline underline-offset-4" href="/docs/cropper">
          /docs/cropper
        </a>
        .
      </p>

      <Group title="JSON tree" />
      <Example id="json" title="Collapsible JSON">
        <div className="max-w-md">
          <JsonTree data={sampleJson} />
        </div>
      </Example>
      <Example
        id="json-deep"
        note="defaultExpandedDepth opens more levels."
        title="Fully expanded"
      >
        <div className="max-w-md">
          <JsonTree data={sampleJson} defaultExpandedDepth={3} />
        </div>
      </Example>

      <Group title="Table of contents" />
      <p className="mt-3 text-muted-foreground text-sm">
        Five styles, nesting, a mobile select and a live page-level example are
        on{" "}
        <a className="underline underline-offset-4" href="/docs/toc">
          /docs/toc
        </a>
        .
      </p>

      <Group title="Swap" />
      <Example
        id="swap"
        note="Icons cross-fade and turn: theme, menu and play/pause."
        title="Icon toggles"
      >
        <SwapDemo />
      </Example>
    </main>
  );
}
