import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectEmpty,
  SelectItem,
  type SelectProps,
  SelectTrigger,
  SelectValue,
} from "./select";

const collection = createListCollection({
  items: [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Grape", value: "grape" },
  ],
});

type Item = { label: string; value: string };
type Props = Partial<Omit<SelectProps<Item>, "collection" | "children">> & {
  showClear?: boolean;
};

function Demo({ showClear, ...props }: Props) {
  return (
    <Select collection={collection} {...props}>
      <SelectTrigger aria-label="Fruit" showClear={showClear}>
        <SelectValue placeholder="Pick" />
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

const trigger = () => screen.getByRole("combobox");

describe("Select multiple", () => {
  it("keeps the popup open, selects several, and reports them all", async () => {
    const onValueChange = vi.fn();
    render(<Demo multiple onValueChange={onValueChange} />);
    await userEvent.click(trigger());
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.click(screen.getByRole("option", { name: "Banana" }));
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["apple", "banana"] }),
    );
    expect(screen.getByRole("option", { name: "Apple" })).toBeVisible();
  });

  it('summarises more than one pick as "first (+N more)"', () => {
    render(<Demo defaultValue={["apple", "banana", "grape"]} multiple />);
    expect(trigger()).toHaveTextContent("Apple (+2 more)");
  });

  it("shows a single pick by its label", () => {
    render(<Demo defaultValue={["banana"]} multiple />);
    expect(trigger()).toHaveTextContent("Banana");
    expect(trigger()).not.toHaveTextContent("more");
  });
});

describe("Select max selection", () => {
  it("ignores picks past the limit", async () => {
    const onValueChange = vi.fn();
    render(<Demo maxSelected={2} multiple onValueChange={onValueChange} />);
    await userEvent.click(trigger());
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.click(screen.getByRole("option", { name: "Banana" }));
    await userEvent.click(screen.getByRole("option", { name: "Grape" }));
    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["apple", "banana"] }),
    );
    expect(trigger()).toHaveTextContent("Apple (+1 more)");
  });

  it("still lets you deselect once the limit is reached", async () => {
    render(
      <Demo defaultValue={["apple", "banana"]} maxSelected={2} multiple />,
    );
    await userEvent.click(trigger());
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    expect(trigger()).toHaveTextContent("Banana");
  });

  it("marks the root once the limit is reached", () => {
    const { container } = render(
      <Demo defaultValue={["apple", "banana"]} maxSelected={2} multiple />,
    );
    expect(container.querySelector("[data-slot=select]")).toHaveAttribute(
      "data-max-reached",
    );
  });
});

describe("Select states", () => {
  it("is disabled when disabled", () => {
    render(<Demo disabled />);
    expect(trigger()).toBeDisabled();
  });

  it("marks the trigger invalid", () => {
    render(<Demo invalid />);
    expect(trigger()).toHaveAttribute("data-invalid");
  });
});

describe("Select clear button", () => {
  it("clears the selection", async () => {
    render(<Demo defaultValue={["banana"]} showClear />);
    expect(trigger()).toHaveTextContent("Banana");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(trigger()).toHaveTextContent("Pick");
  });
});

describe("SelectEmpty", () => {
  it("shows the message for an empty collection", async () => {
    const none = createListCollection<{ label: string; value: string }>({
      items: [],
    });
    render(
      <Select collection={none}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick" />
        </SelectTrigger>
        <SelectContent>
          <SelectEmpty>Nothing here</SelectEmpty>
        </SelectContent>
      </Select>,
    );
    await userEvent.click(trigger());
    expect(await screen.findByText("Nothing here")).toBeInTheDocument();
  });

  it("does not render when there are items", async () => {
    render(
      <Select collection={collection}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick" />
        </SelectTrigger>
        <SelectContent>
          <SelectEmpty>Nothing here</SelectEmpty>
          {collection.items.map((item) => (
            <SelectItem item={item} key={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    );
    await userEvent.click(trigger());
    await screen.findByRole("option", { name: "Apple" });
    expect(screen.queryByText("Nothing here")).not.toBeInTheDocument();
  });
});

describe("SelectItem layout", () => {
  it("renders the check indicator after the label, at the end of the row", async () => {
    render(<Demo defaultValue={["banana"]} />);
    await userEvent.click(trigger());
    const row = await screen.findByRole("option", { name: "Banana" });
    const [first, second] = Array.from(row.children);
    expect(first).toHaveTextContent("Banana");
    expect(second?.querySelector("svg")).not.toBeNull();
  });
});
