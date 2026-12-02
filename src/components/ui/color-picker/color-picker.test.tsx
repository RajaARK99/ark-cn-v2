import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ColorPicker, parseColor } from "./color-picker";

const trigger = () =>
  document.querySelector("[data-part=trigger]") as HTMLElement;
const hex = () =>
  document.querySelector(
    "[data-part=channel-input][data-channel=hex]",
  ) as HTMLInputElement;

describe("ColorPicker", () => {
  it("shows a labelled swatch button and the hex value", () => {
    render(<ColorPicker defaultValue={parseColor("#eb5e41")} label="Brand" />);
    expect(screen.getByText("Brand")).toBeInTheDocument();
    expect(trigger()).toBeInTheDocument();
    expect(hex().value.toLowerCase()).toContain("eb5e41");
  });

  it("opens a popup with the area and the hue slider", async () => {
    render(<ColorPicker defaultValue={parseColor("#336699")} label="c" />);
    await userEvent.click(trigger());
    expect(
      await waitFor(() => {
        const area = document.querySelector("[data-part=area]");
        if (!area) throw new Error("no area");
        return area;
      }),
    ).toBeInTheDocument();
    expect(document.querySelectorAll("[role=slider]").length).toBeGreaterThan(
      1,
    );
  });

  it("alpha adds an opacity input and slider", async () => {
    render(
      <ColorPicker alpha defaultValue={parseColor("#336699")} label="c" />,
    );
    expect(
      document.querySelector("[data-part=channel-input][data-channel=alpha]"),
    ).not.toBeNull();
  });

  it("typing a hex value updates the colour", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        defaultValue={parseColor("#000000")}
        label="c"
        onValueChange={onValueChange}
      />,
    );
    const input = hex();
    await userEvent.clear(input);
    await userEvent.type(input, "ff0000{Enter}");
    await waitFor(() =>
      expect(onValueChange.mock.calls.at(-1)?.[0].valueAsString).toMatch(
        /ff0000|255,\s*0,\s*0/i,
      ),
    );
  });

  it("preset swatches set the colour", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        defaultValue={parseColor("#000000")}
        label="c"
        onValueChange={onValueChange}
        swatches={["#ff0000", "#00ff00"]}
      />,
    );
    await userEvent.click(trigger());
    await userEvent.click(
      await screen.findByRole("button", { name: "#00ff00" }),
    );
    expect(onValueChange).toHaveBeenCalled();
  });

  it("can hide the hex input", () => {
    render(<ColorPicker label="c" showInput={false} />);
    expect(hex()).toBeNull();
  });

  it("disabled pickers cannot be opened", () => {
    render(<ColorPicker disabled label="c" />);
    expect(trigger()).toBeDisabled();
  });
});
