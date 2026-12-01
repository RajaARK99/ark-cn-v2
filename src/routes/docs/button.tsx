import { createFileRoute } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Button, ButtonGroup, type ButtonProps } from "@/components/ui/button";

export const Route = createFileRoute("/docs/button")({
  component: ButtonDocs,
});

const variants = [
  "default",
  "primary",
  "secondary",
  "outline",
  "ghost",
  "soft",
  "neutral",
  "destructive",
  "destructive-outline",
  "success",
  "warning",
  "info",
  "link",
  "inverted",
] as const satisfies readonly NonNullable<ButtonProps["variant"]>[];

const sizes = [
  "xs",
  "sm",
  "default",
  "lg",
] as const satisfies readonly NonNullable<ButtonProps["size"]>[];

const selectClass = "rounded-md border bg-background px-2 py-1";

function ButtonDocs() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [size, setSize] = useState<(typeof sizes)[number]>("default");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = `<Button variant="${variant}" size="${size}"${loading ? " loading" : ""}${disabled ? " disabled" : ""}>
  <PlusIcon aria-hidden="true" />
  Add item
</Button>`;

  return (
    <main className="container py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Button</h1>
      <p className="mt-2 text-muted-foreground">
        Triggers an action. Built on Ark UI's polymorphic factory, so it
        supports <code>asChild</code>.
      </p>

      <section aria-labelledby="playground" className="mt-8">
        <h2 className="text-lg font-medium" id="playground">
          Playground
        </h2>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            Variant
            <select
              className={selectClass}
              onChange={(e) => setVariant(e.target.value as typeof variant)}
              value={variant}
            >
              {variants.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Size
            <select
              className={selectClass}
              onChange={(e) => setSize(e.target.value as typeof size)}
              value={size}
            >
              {sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input
              checked={loading}
              onChange={(e) => setLoading(e.target.checked)}
              type="checkbox"
            />
            Loading
          </label>
          <label className="flex items-center gap-2">
            <input
              checked={disabled}
              onChange={(e) => setDisabled(e.target.checked)}
              type="checkbox"
            />
            Disabled
          </label>
        </div>
        <div className="mt-4 flex min-h-24 items-center justify-center rounded-xl border bg-card p-6">
          <Button
            disabled={disabled}
            loading={loading}
            size={size}
            variant={variant}
          >
            <PlusIcon aria-hidden="true" />
            Add item
          </Button>
        </div>
        <pre
          className="mt-3 overflow-x-auto rounded-lg border bg-code p-3 text-sm"
          dir="ltr"
        >
          {code}
        </pre>
      </section>

      <section aria-labelledby="variants" className="mt-10">
        <h2 className="text-lg font-medium" id="variants">
          Variants
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {variants.map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="sizes" className="mt-10">
        <h2 className="text-lg font-medium" id="sizes">
          Sizes
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {sizes.map((s) => (
            <Button key={s} size={s}>
              {s}
            </Button>
          ))}
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((s) => (
            <Button aria-label={`Add (${s})`} key={s} size={s}>
              <PlusIcon aria-hidden="true" />
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="group" className="mt-10">
        <h2 className="text-lg font-medium" id="group">
          Button group
        </h2>
        <ButtonGroup aria-label="Alignment" className="mt-3">
          <Button variant="outline">Start</Button>
          <Button variant="outline">Center</Button>
          <Button variant="outline">End</Button>
        </ButtonGroup>
      </section>
    </main>
  );
}
