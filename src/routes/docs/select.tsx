import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/docs/select")({
  component: SelectDocs,
});

const frameworks = createListCollection({
  items: [
    { label: "Next.js", value: "next" },
    { label: "Vite", value: "vite" },
    { label: "Astro", value: "astro" },
  ],
});

const languages = createListCollection({
  items: [
    { label: "JavaScript", value: "js" },
    { label: "TypeScript", value: "ts" },
    { label: "Python", value: "py" },
    { label: "Rust", value: "rs" },
  ],
});

const groupedItems = [
  { group: "Frontend", label: "Next.js", value: "next" },
  { group: "Frontend", label: "Vite", value: "vite" },
  { group: "Frontend", label: "Astro", value: "astro" },
  { group: "Backend", label: "Express", value: "express" },
  { group: "Backend", label: "Fastify", value: "fastify" },
  { group: "Backend", label: "NestJS", value: "nest" },
];
const grouped = createListCollection({ items: groupedItems });

const many = createListCollection({
  items: Array.from({ length: 20 }, (_, i) => ({
    label: `Framework ${i + 1}`,
    value: `f${i + 1}`,
  })),
});

const empty = createListCollection<{ label: string; value: string }>({
  items: [],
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
      <div className="mt-3 flex max-w-sm flex-col gap-4">{children}</div>
    </section>
  );
}

function Items({
  collection,
}: {
  collection: { items: { label: string; value: string }[] };
}) {
  return collection.items.map((item) => (
    <SelectItem item={item} key={item.value}>
      {item.label}
    </SelectItem>
  ));
}

function SelectDocs() {
  const [max, setMax] = useState<string[]>(["js"]);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Select</h1>
      <p className="mt-2 text-muted-foreground">
        A list of options in a popup. Built on Ark's Select; pass a collection
        from <code>createListCollection</code>.
      </p>

      <Example id="default" title="Default">
        <Select collection={frameworks} name="framework">
          <SelectTrigger>
            <SelectValue placeholder="Select framework" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={frameworks} />
          </SelectContent>
        </Select>
      </Example>

      <Example
        id="sizes"
        title="Size"
        note="size on SelectTrigger: sm, default, lg."
      >
        {(["sm", "default", "lg"] as const).map((size) => (
          <Select collection={frameworks} key={size}>
            <SelectTrigger size={size}>
              <SelectValue placeholder={`Select framework (${size})`} />
            </SelectTrigger>
            <SelectContent>
              <Items collection={frameworks} />
            </SelectContent>
          </Select>
        ))}
      </Example>

      <Example id="disabled" title="Disabled">
        <Select collection={frameworks} defaultValue={["vite"]} disabled>
          <SelectTrigger>
            <SelectValue placeholder="Select framework" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={frameworks} />
          </SelectContent>
        </Select>
      </Example>

      <Example id="invalid" title="Invalid">
        <Select collection={frameworks} invalid>
          <SelectTrigger>
            <SelectValue placeholder="Select framework" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={frameworks} />
          </SelectContent>
        </Select>
      </Example>

      <Example
        id="multiple"
        title="Multiple"
        note='More than one pick reads "JavaScript (+1 more)". The popup stays open.'
      >
        <Select
          collection={languages}
          defaultValue={["js", "ts"]}
          multiple
          name="languages"
        >
          <SelectTrigger showClear>
            <SelectValue placeholder="Select languages" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={languages} />
          </SelectContent>
        </Select>
      </Example>

      <Example id="grouping" title="Grouping">
        <Select collection={grouped}>
          <SelectTrigger>
            <SelectValue placeholder="Select framework" />
          </SelectTrigger>
          <SelectContent>
            {["Frontend", "Backend"].map((group) => (
              <SelectGroup key={group}>
                <SelectGroupLabel>{group}</SelectGroupLabel>
                {groupedItems
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <SelectItem item={item} key={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </Example>

      <Example id="with-field" title="With Field">
        <Field invalid>
          <FieldLabel>Framework</FieldLabel>
          <Select collection={frameworks}>
            <SelectTrigger>
              <SelectValue placeholder="Select a framework" />
            </SelectTrigger>
            <SelectContent>
              <Items collection={frameworks} />
            </SelectContent>
          </Select>
          <FieldDescription>Used for the starter template.</FieldDescription>
          <FieldError>Pick a framework to continue.</FieldError>
        </Field>
        <Select collection={frameworks}>
          <SelectLabel>Standalone label</SelectLabel>
          <SelectTrigger>
            <SelectValue placeholder="Select a framework" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={frameworks} />
          </SelectContent>
        </Select>
      </Example>

      <Example
        id="max"
        title="Max selection"
        note={`Pick up to 2 (${max.length}/2). Extra options dim once the limit is reached.`}
      >
        <Select
          collection={languages}
          maxSelected={2}
          multiple
          onValueChange={({ value }) => setMax(value)}
          value={max}
        >
          <SelectTrigger showClear>
            <SelectValue placeholder="Select up to 2 languages" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={languages} />
          </SelectContent>
        </Select>
      </Example>

      <Example
        id="scrollable"
        title="Scrollable"
        note="The popup scrolls past 18rem."
      >
        <Select collection={many}>
          <SelectTrigger>
            <SelectValue placeholder="Select framework" />
          </SelectTrigger>
          <SelectContent>
            <Items collection={many} />
          </SelectContent>
        </Select>
      </Example>

      <Example
        id="empty"
        title="Empty"
        note="SelectEmpty renders when the collection has no items."
      >
        <Select collection={empty}>
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectEmpty>No options available.</SelectEmpty>
          </SelectContent>
        </Select>
      </Example>
    </main>
  );
}
