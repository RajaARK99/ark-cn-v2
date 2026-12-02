import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CalendarDate, CalendarDateTime } from "../calendar";
import { DateInput } from "./date-input";

const segments = () =>
  [...document.querySelectorAll("[data-part=segment]")] as HTMLElement[];

describe("DateInput", () => {
  it("renders month, day and year segments plus separators", () => {
    render(<DateInput label="Date" />);
    const editable = segments().filter(
      (s) => s.getAttribute("data-type") !== "literal",
    );
    expect(editable.map((s) => s.getAttribute("data-type"))).toEqual([
      "month",
      "day",
      "year",
    ]);
  });

  it("shows the default value", () => {
    render(
      <DateInput defaultValue={[new CalendarDate(2026, 3, 14)]} label="Date" />,
    );
    expect(
      document.querySelector("[data-slot=date-input-segments]"),
    ).toHaveTextContent("3/14/2026");
  });

  it("arrow keys fill an empty date and report it", async () => {
    const onValueChange = vi.fn();
    render(<DateInput label="Date" onValueChange={onValueChange} />);
    const [month, day, year] = segments().filter(
      (x) => x.getAttribute("data-type") !== "literal",
    ) as HTMLElement[];
    for (const seg of [month, day, year]) {
      seg?.focus();
      await userEvent.keyboard("{ArrowUp}");
    }
    await waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange.mock.calls.at(-1)?.[0].value).toHaveLength(1);
  });

  it("arrow keys step a focused segment", async () => {
    render(
      <DateInput defaultValue={[new CalendarDate(2026, 3, 14)]} label="Date" />,
    );
    (segments()[0] as HTMLElement).focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(
      document.querySelector("[data-slot=date-input-segments]"),
    ).toHaveTextContent("4/14/2026");
  });

  it("minute granularity adds time segments", () => {
    render(
      <DateInput
        granularity="minute"
        label="Starts"
        placeholderValue={new CalendarDateTime(2026, 1, 1, 9, 0)}
      />,
    );
    const types = segments().map((s) => s.getAttribute("data-type"));
    expect(types).toContain("hour");
    expect(types).toContain("minute");
  });

  it("uses the locale's order and separators", () => {
    render(<DateInput label="Datum" locale="de-DE" />);
    const types = segments()
      .filter((s) => s.getAttribute("data-type") !== "literal")
      .map((s) => s.getAttribute("data-type"));
    expect(types).toEqual(["day", "month", "year"]);
  });

  it("shows the description", () => {
    render(<DateInput description="Within 30 days" label="Date" />);
    expect(screen.getByText("Within 30 days")).toBeInTheDocument();
  });

  it("disabled segments are not editable", () => {
    render(<DateInput disabled label="Date" />);
    expect(segments()[0]).toHaveAttribute("aria-disabled", "true");
  });
});
