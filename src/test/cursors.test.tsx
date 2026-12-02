import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox } from "@/components/ui/combobox";
import { FileUpload, FileUploadDropzone } from "@/components/ui/file-upload";
import { NativeSelect } from "@/components/ui/native-select";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

// Clickable things must show a pointer. Tailwind v4 resets buttons to the default cursor,
// so these assertions guard both the explicit classes and the global base rule.
describe("pointer cursors on clickable controls", () => {
  it("has a global rule restoring the pointer on enabled buttons and selects", () => {
    const css = readFileSync("src/styles/globals.css", "utf8");
    expect(css).toMatch(/button:not\(:disabled\)[\s\S]*cursor:\s*pointer/);
    expect(css).toMatch(/select:not\(:disabled\)/);
  });

  it("checkbox, radio and switch roots are pointers (and not-allowed when disabled)", () => {
    render(
      <>
        <Checkbox>Check</Checkbox>
        <RadioGroup aria-label="r">
          <Radio value="a">Radio</Radio>
        </RadioGroup>
        <Switch>Switch</Switch>
      </>,
    );
    for (const name of ["Check", "Radio", "Switch"]) {
      const root = screen.getByText(name).closest("label");
      expect(root?.className).toContain("cursor-pointer");
      expect(root?.className).toContain("data-disabled:cursor-not-allowed");
    }
  });

  it("select trigger and options are pointers", async () => {
    const collection = createListCollection({
      items: [{ label: "Apple", value: "apple" }],
    });
    render(
      <Select collection={collection}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem item={collection.items[0]}>Apple</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger.className).toContain("cursor-pointer");
    await userEvent.click(trigger);
    expect(
      (await screen.findByRole("option", { name: "Apple" })).className,
    ).toContain("cursor-pointer");
  });

  it("native select is a pointer", () => {
    render(
      <NativeSelect aria-label="n">
        <option>a</option>
      </NativeSelect>,
    );
    expect(screen.getByRole("combobox").className).toContain("cursor-pointer");
  });

  it("combobox options and chip remove buttons are pointers", async () => {
    render(
      <Combobox
        defaultValue={["apple"]}
        items={[{ label: "Apple", value: "apple" }]}
        multiple
      />,
    );
    expect(
      screen.getByRole("button", { name: "Remove Apple" }).className,
    ).toContain("cursor-pointer");
    await userEvent.click(screen.getByRole("combobox"));
    expect(
      (await screen.findByRole("option", { name: "Apple" })).className,
    ).toContain("cursor-pointer");
  });

  it("file dropzone is a pointer", () => {
    render(
      <FileUpload>
        <FileUploadDropzone>Drop</FileUploadDropzone>
      </FileUpload>,
    );
    expect(screen.getByText("Drop").className).toContain("cursor-pointer");
  });
});
