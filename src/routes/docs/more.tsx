import { createFileRoute } from "@tanstack/react-router";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Editable } from "@/components/ui/editable";
import { Rating } from "@/components/ui/rating";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  Splitter,
  SplitterHandle,
  SplitterPanel,
} from "@/components/ui/splitter";
import { TagsInput } from "@/components/ui/tags-input";
import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle";

export const Route = createFileRoute("/docs/more")({
  component: MoreDocs,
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

const pane = "flex h-full items-center justify-center p-4 text-sm";

function ControlledRating() {
  const [value, setValue] = useState(3);
  return (
    <div className="flex flex-col gap-2">
      <Rating
        label="Your rating"
        onValueChange={(d) => setValue(d.value)}
        value={value}
      />
      <p className="text-muted-foreground text-sm">Value: {value}</p>
    </div>
  );
}

function ControlledSegments() {
  const [value, setValue] = useState("week");
  return (
    <div className="flex flex-col gap-2">
      <SegmentedControl
        aria-label="Range"
        onValueChange={(d) => setValue(d.value ?? "")}
        options={[
          { label: "Day", value: "day" },
          { label: "Week", value: "week" },
          { label: "Month", value: "month" },
          { label: "Year", value: "year" },
        ]}
        value={value}
      />
      <p className="text-muted-foreground text-sm">Showing: {value}</p>
    </div>
  );
}

function ControlledTags() {
  const [tags, setTags] = useState(["react", "typescript"]);
  return (
    <div className="flex flex-col gap-2">
      <TagsInput
        clearable
        description="Press Enter or comma to add. Backspace removes the last tag."
        label="Skills"
        onValueChange={(d) => setTags(d.value)}
        value={tags}
      />
      <p className="text-muted-foreground text-sm">
        {tags.length} tag{tags.length === 1 ? "" : "s"}:{" "}
        {tags.join(", ") || "none"}
      </p>
    </div>
  );
}

function MoreDocs() {
  const [bold, setBold] = useState(false);
  const releases = Array.from({ length: 30 }, (_, i) => `Release v1.${i}.0`);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">More components</h1>
      <p className="mt-2 text-muted-foreground">
        Toggle, Toggle group, Segmented control, Rating, Tags input, Editable,
        Scroll area, Splitter and Carousel.
      </p>

      <h2 className="mt-12 border-b pb-2 text-2xl font-semibold">Toggle</h2>

      <Example id="toggle-basic" title="Toggle">
        <div className="flex flex-wrap items-center gap-2">
          <Toggle aria-label="Bold" onPressedChange={setBold} pressed={bold}>
            <BoldIcon aria-hidden="true" />
          </Toggle>
          <Toggle aria-label="Italic" variant="outline">
            <ItalicIcon aria-hidden="true" />
          </Toggle>
          <Toggle variant="outline">
            <UnderlineIcon aria-hidden="true" />
            Underline
          </Toggle>
          <Toggle aria-label="Disabled" disabled>
            <BoldIcon aria-hidden="true" />
          </Toggle>
        </div>
      </Example>

      <Example id="toggle-sizes" title="Sizes and variants">
        <div className="flex flex-wrap items-center gap-2">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Toggle
              aria-label={`Bold ${size}`}
              key={size}
              size={size}
              variant="outline"
            >
              <BoldIcon aria-hidden="true" />
            </Toggle>
          ))}
        </div>
      </Example>

      <Example
        id="toggle-group-single"
        note="Single selection: pick one alignment."
        title="Toggle group (single)"
      >
        <ToggleGroup
          aria-label="Alignment"
          defaultValue={["left"]}
          variant="outline"
        >
          <ToggleGroupItem aria-label="Align left" value="left">
            <AlignLeftIcon aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Align center" value="center">
            <AlignCenterIcon aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Align right" value="right">
            <AlignRightIcon aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <Example
        id="toggle-group-multiple"
        note="multiple + attached: join the buttons into one bar."
        title="Toggle group (multiple, attached)"
      >
        <ToggleGroup
          aria-label="Text style"
          attached
          multiple
          variant="outline"
        >
          <ToggleGroupItem aria-label="Bold" value="bold">
            <BoldIcon aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Italic" value="italic">
            <ItalicIcon aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Underline" value="underline">
            <UnderlineIcon aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">
        Segmented control
      </h2>

      <Example
        id="segments"
        note="A radio group styled as segments with a sliding highlight."
        title="Basic"
      >
        <ControlledSegments />
      </Example>

      <Example id="segments-variants" title="Sizes, labels and disabled">
        <div className="flex flex-col items-start gap-4">
          {(["sm", "default", "lg"] as const).map((size) => (
            <SegmentedControl
              aria-label={`View ${size}`}
              defaultValue="list"
              key={size}
              options={[
                { label: "List", value: "list" },
                { label: "Grid", value: "grid" },
                { label: "Map", value: "map", disabled: true },
              ]}
              size={size}
            />
          ))}
          <SegmentedControl
            defaultValue="monthly"
            fullWidth
            label="Billing"
            options={[
              { label: "Monthly", value: "monthly" },
              { label: "Yearly", value: "yearly" },
            ]}
          />
        </div>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Rating</h2>

      <Example id="rating" title="Controlled">
        <ControlledRating />
      </Example>

      <Example id="rating-variants" title="Sizes, half stars and read-only">
        <div className="flex flex-col gap-4">
          <Rating defaultValue={2} label="Small" size="sm" />
          <Rating allowHalf defaultValue={3.5} label="Half stars" />
          <Rating defaultValue={4} label="Large, 7 stars" size="lg" count={7} />
          <Rating defaultValue={4} label="Read-only" readOnly />
          <Rating defaultValue={2} disabled label="Disabled" />
        </div>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Tags input</h2>

      <Example id="tags" title="Controlled with clear">
        <ControlledTags />
      </Example>

      <Example id="tags-limits" title="Max and states">
        <div className="flex flex-col gap-4">
          <TagsInput
            defaultValue={["one", "two"]}
            description="At most 3 tags."
            label="Limited"
            max={3}
          />
          <TagsInput defaultValue={["locked"]} disabled label="Disabled" />
          <TagsInput defaultValue={["a"]} invalid label="Invalid" />
        </div>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Editable</h2>

      <Example
        id="editable"
        note="Click the text (or press Enter on it) to edit; Enter saves, Escape cancels."
        title="Inline text"
      >
        <Editable defaultValue="Quarterly report" label="Title" />
      </Example>

      <Example id="editable-buttons" title="With buttons">
        <Editable
          defaultValue="Project Atlas"
          label="Project name"
          showButtons
        />
      </Example>

      <Example
        id="editable-multiline"
        note="multiline uses a textarea; Ctrl/Cmd+Enter saves."
        title="Multiline"
      >
        <Editable
          defaultValue={"First line\nSecond line"}
          label="Notes"
          multiline
          showButtons
        />
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">
        Scroll area
      </h2>

      <Example
        id="scroll-vertical"
        note="Slim scrollbars that appear on hover or while scrolling. Keyboard: focus the area and use the arrow keys."
        title="Vertical"
      >
        <ScrollArea
          aria-label="Releases"
          className="h-56 w-72 rounded-lg border"
        >
          <ul className="p-3 text-sm">
            {releases.map((r) => (
              <li className="border-b py-2 last:border-0" key={r}>
                {r}
              </li>
            ))}
          </ul>
        </ScrollArea>
      </Example>

      <Example id="scroll-horizontal" title="Horizontal">
        <ScrollArea
          aria-label="Gallery"
          className="w-80 rounded-lg border"
          orientation="horizontal"
        >
          <div className="flex gap-3 p-3 pb-5">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                className="flex size-24 shrink-0 items-center justify-center rounded-md bg-muted text-sm"
                key={`tile-${i + 1}`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </ScrollArea>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Splitter</h2>

      <Example
        id="splitter-h"
        note="Drag the divider or focus it and use the arrow keys."
        title="Horizontal"
      >
        <Splitter
          className="h-56"
          panels={[
            { id: "a", minSize: 20 },
            { id: "b", minSize: 20 },
          ]}
        >
          <SplitterPanel id="a">
            <div className={pane}>Sidebar</div>
          </SplitterPanel>
          <SplitterHandle id="a:b" />
          <SplitterPanel id="b">
            <div className={pane}>Content</div>
          </SplitterPanel>
        </Splitter>
      </Example>

      <Example
        id="splitter-v"
        note="Nested: a vertical splitter inside the right panel."
        title="Vertical and nested"
      >
        <Splitter
          className="h-72"
          panels={[
            { id: "left", minSize: 15 },
            { id: "right", minSize: 30 },
          ]}
        >
          <SplitterPanel id="left">
            <div className={pane}>Files</div>
          </SplitterPanel>
          <SplitterHandle id="left:right" />
          <SplitterPanel id="right">
            <Splitter
              className="h-full rounded-none border-0"
              orientation="vertical"
              panels={[
                { id: "top", minSize: 20 },
                { id: "bottom", minSize: 20 },
              ]}
            >
              <SplitterPanel id="top">
                <div className={pane}>Editor</div>
              </SplitterPanel>
              <SplitterHandle id="top:bottom" />
              <SplitterPanel id="bottom">
                <div className={pane}>Terminal</div>
              </SplitterPanel>
            </Splitter>
          </SplitterPanel>
        </Splitter>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Carousel</h2>
      <p className="mt-3 text-muted-foreground text-sm">
        The carousel has its own page with every layout:{" "}
        <a className="underline underline-offset-4" href="/docs/carousel">
          /docs/carousel
        </a>
        .
      </p>
    </main>
  );
}
