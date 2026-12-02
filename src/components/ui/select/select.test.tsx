import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./select";

const collection = createListCollection({
  items: [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { disabled: true, label: "Cherry", value: "cherry" },
  ],
});

function Demo({ onValueChange }: { onValueChange?: (d: unknown) => void }) {
  return (
    <Select collection={collection} name="fruit" onValueChange={onValueChange}>
      <SelectLabel>Fruit</SelectLabel>
      <SelectTrigger>
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        {collection.items.map((item) => (
          <SelectItem item={item} key={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("shows the placeholder and a labelled trigger", () => {
    render(<Demo />);
    expect(screen.getByText("Pick a fruit")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /Fruit/ })).toBeInTheDocument();
  });

  it("opens, selects an option and shows it as the value", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox", { name: /Fruit/ }));
    await userEvent.click(
      await screen.findByRole("option", { name: "Banana" }),
    );
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["banana"] }),
    );
    expect(screen.getByRole("combobox", { name: /Fruit/ })).toHaveTextContent(
      "Banana",
    );
  });

  it("marks disabled options", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("combobox", { name: /Fruit/ }));
    const cherry = await screen.findByRole("option", { name: "Cherry" });
    expect(cherry).toHaveAttribute("aria-disabled", "true");
  });
});
