import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function Demo(
  props: Partial<React.ComponentProps<typeof Tabs>> & {
    variant?: "default" | "underline";
    size?: "sm" | "default" | "lg";
  } = {},
) {
  const { variant, size, ...root } = props;
  return (
    <Tabs defaultValue="a" {...root}>
      <TabsList size={size} variant={variant}>
        <TabsTrigger value="a">Alpha</TabsTrigger>
        <TabsTrigger value="b">Beta</TabsTrigger>
        <TabsTrigger disabled value="c">
          Gamma
        </TabsTrigger>
      </TabsList>
      <TabsContent value="a">Panel A</TabsContent>
      <TabsContent value="b">Panel B</TabsContent>
      <TabsContent value="c">Panel C</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("renders a tablist with the default tab selected and its panel shown", () => {
    render(<Demo />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
  });

  it("switches panels on click and reports the change", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: "b" }),
    );
  });

  it("moves with arrow keys, skipping disabled tabs, and Home/End jump", async () => {
    render(<Demo />);
    // Ark moves focus on the next animation frame, so wait for it after each key.
    const focused = (name: string) =>
      waitFor(() => expect(screen.getByRole("tab", { name })).toHaveFocus());
    await userEvent.click(screen.getByRole("tab", { name: "Alpha" }));
    await userEvent.keyboard("{ArrowRight}");
    await focused("Beta");
    await userEvent.keyboard("{ArrowRight}");
    await focused("Alpha"); // skips the disabled Gamma and wraps
    await userEvent.keyboard("{End}");
    await focused("Beta"); // last enabled tab
    await userEvent.keyboard("{Home}");
    await focused("Alpha");
  });

  it("does not select a disabled tab", async () => {
    render(<Demo />);
    const disabled = screen.getByRole("tab", { name: "Gamma" });
    expect(disabled).toBeDisabled();
    await userEvent.click(disabled);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
  });

  it("is controllable with value", () => {
    render(<Demo defaultValue={undefined} value="b" />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
  });

  it("exposes vertical orientation", () => {
    render(<Demo orientation="vertical" />);
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("supports the underline variant and sizes", () => {
    render(<Demo size="lg" variant="underline" />);
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "data-variant",
      "underline",
    );
    expect(screen.getByRole("tab", { name: "Alpha" }).className).toContain(
      "h-9",
    );
  });

  it("renders a sliding indicator inside the list", () => {
    const { container } = render(<Demo />);
    expect(
      container.querySelector(
        "[data-slot=tabs-list] [data-slot=tabs-indicator]",
      ),
    ).not.toBeNull();
  });

  it("gives tabs a pointer cursor", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: "Beta" }).className).toContain(
      "cursor-pointer",
    );
  });
});
