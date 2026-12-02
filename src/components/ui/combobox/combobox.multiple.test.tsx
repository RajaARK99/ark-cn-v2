import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Combobox, type ComboboxItem } from "./combobox";

const fruits: ComboboxItem[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Grape", value: "grape" },
];

describe("Combobox multiple (chips)", () => {
  it("shows the initial values as chips", () => {
    render(
      <Combobox defaultValue={["apple", "grape"]} items={fruits} multiple />,
    );
    expect(
      screen.getByRole("button", { name: "Remove Apple" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Remove Grape" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove Banana" }),
    ).not.toBeInTheDocument();
  });

  it("adds several items and keeps the list open", async () => {
    const onValueChange = vi.fn();
    render(<Combobox items={fruits} multiple onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.click(screen.getByRole("option", { name: "Banana" }));
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["apple", "banana"] }),
    );
    expect(screen.getByRole("option", { name: "Grape" })).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Remove Banana" }),
    ).toBeInTheDocument();
  });

  it("removes a chip with its button", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        defaultValue={["apple", "banana"]}
        items={fruits}
        multiple
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove Apple" }));
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["banana"] }),
    );
    expect(
      screen.queryByRole("button", { name: "Remove Apple" }),
    ).not.toBeInTheDocument();
  });

  it("Backspace in the empty input removes the last chip, one at a time", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        defaultValue={["apple", "banana"]}
        items={fruits}
        multiple
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: ["apple"] }),
    );
    expect(
      screen.queryByRole("button", { name: "Remove Banana" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Remove Apple" }),
    ).toBeInTheDocument();
    await userEvent.keyboard("{Backspace}");
    expect(
      screen.queryByRole("button", { name: "Remove Apple" }),
    ).not.toBeInTheDocument();
  });

  it("Backspace edits typed text first and keeps the chips", async () => {
    render(<Combobox defaultValue={["apple"]} items={fruits} multiple />);
    await userEvent.type(screen.getByRole("combobox"), "b");
    await userEvent.keyboard("{Backspace}");
    expect(
      screen.getByRole("button", { name: "Remove Apple" }),
    ).toBeInTheDocument();
  });

  it("hides the placeholder once something is chosen", () => {
    render(
      <Combobox
        defaultValue={["apple"]}
        items={fruits}
        multiple
        placeholder="Pick"
      />,
    );
    expect(screen.getByRole("combobox")).not.toHaveAttribute("placeholder");
  });
});

describe("Combobox multiple (count)", () => {
  it("shows a count badge instead of chips", () => {
    render(
      <Combobox
        defaultValue={["apple", "grape"]}
        display="count"
        items={fruits}
        multiple
      />,
    );
    expect(screen.getByText("2 selected")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove Apple" }),
    ).not.toBeInTheDocument();
  });

  it("hides the badge when empty and keeps the placeholder", () => {
    render(
      <Combobox display="count" items={fruits} multiple placeholder="Pick" />,
    );
    expect(screen.queryByText(/selected/)).not.toBeInTheDocument();
    expect(screen.getByRole("combobox")).toHaveAttribute("placeholder", "Pick");
  });

  it("updates the count as items are picked and keeps the list open", async () => {
    render(<Combobox display="count" items={fruits} multiple />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("option", { name: "Banana" }));
    expect(screen.getByText("2 selected")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Grape" })).toBeVisible();
  });

  it("supports a custom count label and Backspace removal", async () => {
    render(
      <Combobox
        countLabel={(n) => `${n} fruits`}
        defaultValue={["apple", "banana"]}
        display="count"
        items={fruits}
        multiple
      />,
    );
    expect(screen.getByText("2 fruits")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{Backspace}");
    expect(screen.getByText("1 fruits")).toBeInTheDocument();
  });
});

describe("Combobox states and layout", () => {
  it("is disabled when disabled", () => {
    render(<Combobox disabled items={fruits} />);
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("marks the input invalid", () => {
    render(<Combobox invalid items={fruits} />);
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("renders a start addon", () => {
    render(
      <Combobox
        items={fruits}
        startAddon={<span data-testid="addon">icon</span>}
      />,
    );
    expect(screen.getByTestId("addon")).toBeInTheDocument();
  });

  it("lists grouped items under their headings", async () => {
    render(
      <Combobox
        items={[
          { group: "Fruit", label: "Apple", value: "apple" },
          { group: "Veg", label: "Carrot", value: "carrot" },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole("combobox"));
    expect(await screen.findByText("Fruit")).toBeInTheDocument();
    expect(screen.getByText("Veg")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Carrot" })).toBeInTheDocument();
  });

  it("clears a single selection with the clear button", async () => {
    render(<Combobox defaultValue={["apple"]} items={fruits} />);
    expect(screen.getByRole("combobox")).toHaveValue("Apple");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("combobox")).toHaveValue("");
  });
});
