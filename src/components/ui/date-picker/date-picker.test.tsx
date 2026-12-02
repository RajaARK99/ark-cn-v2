import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { parseDate } from "../calendar";
import { DatePicker } from "./date-picker";

const march = [parseDate("2026-03-14")];
const field = (i = 0) =>
  document.querySelectorAll<HTMLInputElement>("[data-part=input]")[
    i
  ] as HTMLInputElement;

describe("DatePicker", () => {
  it("renders a labelled field and an open-calendar button", () => {
    render(<DatePicker label="Birthday" />);
    expect(screen.getByLabelText("Birthday")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open calendar" }),
    ).toBeInTheDocument();
  });

  it("without a visible label the field is named by inputLabel", () => {
    render(<DatePicker inputLabel="Check-in" />);
    expect(
      screen.getByRole("textbox", { name: "Check-in" }),
    ).toBeInTheDocument();
  });

  it("shows the formatted default value", () => {
    render(<DatePicker defaultValue={march} label="d" />);
    expect(field().value).toBe("03/14/2026");
  });

  it("opens a calendar and picks a day, closing afterwards", async () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultValue={march}
        label="d"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Open calendar" }),
    );
    const cell = await screen.findByRole("button", { name: /March 20, 2026/ });
    await userEvent.click(cell);
    expect(onValueChange.mock.calls.at(-1)?.[0].value[0].toString()).toBe(
      "2026-03-20",
    );
    await waitFor(() => expect(field().value).toBe("03/20/2026"));
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: /March 21, 2026/ }),
      ).toBeNull(),
    );
  });

  it("parses typed text", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker label="d" onValueChange={onValueChange} />);
    await userEvent.type(field(), "04/02/2026{Enter}");
    await waitFor(() =>
      expect(onValueChange.mock.calls.at(-1)?.[0].value[0].toString()).toBe(
        "2026-04-02",
      ),
    );
  });

  it("clear button empties the value and disappears", async () => {
    render(<DatePicker defaultValue={march} label="d" />);
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(field().value).toBe("");
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  });

  it("is not clearable on request", () => {
    render(<DatePicker clearable={false} defaultValue={march} label="d" />);
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  });

  it("range mode shows two fields", () => {
    render(<DatePicker label="Stay" selectionMode="range" />);
    expect(document.querySelectorAll("[data-part=input]")).toHaveLength(2);
  });

  it("presets fill the value", async () => {
    render(
      <DatePicker
        label="d"
        presets={[
          {
            label: "Spring",
            value: [parseDate("2026-03-01"), parseDate("2026-05-31")],
          },
        ]}
        selectionMode="range"
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Open calendar" }),
    );
    await userEvent.click(await screen.findByText("Spring"));
    await waitFor(() => expect(field(0).value).toBe("03/01/2026"));
    expect(field(1).value).toBe("05/31/2026");
  });

  it("disabled picker cannot be opened", async () => {
    render(<DatePicker disabled label="d" />);
    expect(
      screen.getByRole("button", { name: "Open calendar" }),
    ).toBeDisabled();
  });

  it("invalid marks the field", () => {
    render(<DatePicker invalid label="d" />);
    expect(field()).toHaveAttribute("aria-invalid", "true");
  });

  it("renders footer content in the popup", async () => {
    render(<DatePicker footer={<p>Closes at 18:00</p>} label="d" />);
    await userEvent.click(
      screen.getByRole("button", { name: "Open calendar" }),
    );
    expect(await screen.findByText("Closes at 18:00")).toBeInTheDocument();
  });
});
