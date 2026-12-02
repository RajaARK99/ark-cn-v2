import { createFileRoute } from "@tanstack/react-router";
import { MapPinIcon, SearchIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Autocomplete } from "@/components/ui/autocomplete";
import { Combobox, type ComboboxItem } from "@/components/ui/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

export const Route = createFileRoute("/docs/combobox")({
  component: ComboboxDocs,
});

const fruits: ComboboxItem[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
];

const grouped: ComboboxItem[] = [
  { group: "Fruits", label: "Apple", value: "apple" },
  { group: "Fruits", label: "Banana", value: "banana" },
  { group: "Vegetables", label: "Carrot", value: "carrot" },
  { group: "Vegetables", label: "Broccoli", value: "broccoli" },
];

const countries: ComboboxItem[] = [
  { label: "Afghanistan", value: "af" },
  { label: "Albania", value: "al" },
  { label: "Algeria", value: "dz" },
  { label: "Argentina", value: "ar" },
  { label: "Australia", value: "au" },
  { label: "Brazil", value: "br" },
  { label: "Canada", value: "ca" },
  { label: "Egypt", value: "eg" },
  { label: "France", value: "fr" },
  { label: "Germany", value: "de" },
  { label: "India", value: "in" },
  { label: "Japan", value: "jp" },
  { label: "Mexico", value: "mx" },
  { label: "Spain", value: "es" },
  { label: "United Kingdom", value: "gb" },
  { label: "United States", value: "us" },
];

const many: ComboboxItem[] = Array.from({ length: 40 }, (_, i) => ({
  label: `Option ${i + 1}`,
  value: `o${i + 1}`,
}));

const cities: ComboboxItem[] = [
  { label: "Cairo", value: "cairo" },
  { label: "Berlin", value: "berlin" },
  { label: "Paris", value: "paris" },
  { label: "Tokyo", value: "tokyo" },
];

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

function ComboboxDocs() {
  const [picked, setPicked] = useState<string[]>(["banana"]);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Combobox</h1>
      <p className="mt-2 text-muted-foreground">
        A searchable list. Type to filter, then pick. Add <code>multiple</code>{" "}
        for several picks, shown as chips or a count.
      </p>

      <Example id="default" title="Default">
        <Combobox items={fruits} placeholder="Select a fruit" />
      </Example>

      <Example
        id="controlled"
        title="Controlled"
        note={`Selected: ${picked.join(", ") || "none"}`}
      >
        <Combobox
          items={fruits}
          onValueChange={({ value }) => setPicked(value)}
          placeholder="Select a fruit"
          value={picked}
        />
      </Example>

      <Example id="size" title="Size">
        {(["sm", "default", "lg"] as const).map((size) => (
          <Combobox
            items={fruits}
            key={size}
            placeholder={`Size: ${size}`}
            size={size}
          />
        ))}
      </Example>

      <Example id="invalid" title="Invalid">
        <Combobox invalid items={fruits} placeholder="Select a fruit" />
      </Example>

      <Example id="disabled" title="Disabled">
        <Combobox
          defaultValue={["apple"]}
          disabled
          items={fruits}
          placeholder="Select a fruit"
        />
      </Example>

      <Example id="group" title="Group">
        <Combobox items={grouped} placeholder="Select food" />
      </Example>

      <Example id="with-field" title="With Field">
        <Field invalid>
          <FieldLabel>Fruit</FieldLabel>
          <Combobox items={fruits} placeholder="Select a fruit" />
          <FieldDescription>Used for the smoothie.</FieldDescription>
          <FieldError>Pick a fruit to continue.</FieldError>
        </Field>
      </Example>

      <Example id="scrollable" title="Scrollable">
        <Combobox items={many} placeholder="Search 40 options" />
      </Example>

      <Example
        id="empty"
        title="Empty"
        note="Type something that matches nothing."
      >
        <Combobox
          emptyText="No fruit found."
          items={fruits}
          placeholder="Try “zzz”"
        />
      </Example>

      <Example id="start-icon" title="With start icon">
        <Combobox
          items={fruits}
          placeholder="Search fruit"
          startAddon={<SearchIcon aria-hidden="true" />}
        />
      </Example>

      <Example
        id="input-in-popup"
        title="With input inside popup"
        note="A select-like button; the search field opens inside the popup."
      >
        <Combobox
          items={countries}
          placeholder="Select country"
          searchPlaceholder="e.g. United Kingdom"
          trigger="button"
        />
        <Combobox
          defaultValue={["fr"]}
          items={countries}
          placeholder="Select country"
          size="sm"
          trigger="button"
        />
      </Example>

      <Example
        id="input-in-popup-multiple"
        title="With input inside popup (multiple)"
        note='More than one pick reads "France (+1 more)". The popup stays open.'
      >
        <Combobox
          defaultValue={["fr", "de"]}
          items={countries}
          multiple
          placeholder="Select countries"
          trigger="button"
        />
      </Example>

      <Example
        id="multiple-chips"
        title="Multiple (chips)"
        note="Backspace in the empty input removes the last chip."
      >
        <Combobox
          defaultValue={["apple", "banana"]}
          items={fruits}
          multiple
          placeholder="Select fruits"
        />
      </Example>

      <Example
        id="multiple-start"
        title="Multiple with start addon"
        note="Chips and a leading icon."
      >
        <Combobox
          defaultValue={["cairo"]}
          items={cities}
          multiple
          placeholder="Select cities"
          startAddon={<MapPinIcon aria-hidden="true" />}
        />
      </Example>

      <Example id="multiple-count" title="Multiple (count)">
        <Combobox
          defaultValue={["apple", "banana", "grape"]}
          display="count"
          items={fruits}
          multiple
          placeholder="Select fruits"
        />
      </Example>

      <Example
        id="clear"
        title="With clear button"
        note="Single mode shows it by default; here it is also on a multiple field."
      >
        <Combobox
          clearable
          defaultValue={["apple", "mango"]}
          display="count"
          items={fruits}
          multiple
          placeholder="Select fruits"
        />
      </Example>

      <Example
        id="autocomplete"
        title="Autocomplete"
        note="Suggestions only. Any text is valid."
      >
        <Autocomplete items={cities} placeholder="Type a city, or anything" />
      </Example>
    </main>
  );
}
