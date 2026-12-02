import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Calendar, CalendarDate, CalendarDateTime } from "../calendar";
import { DateInput } from "./date-input";

const text = () =>
  document.querySelector("[data-slot=date-input-segments]")?.textContent;

describe("DateInput with calendar", () => {
  it("has no calendar button by default", () => {
    render(<DateInput label="Date" />);
    expect(screen.queryByRole("button", { name: "Open calendar" })).toBeNull();
  });

  it("picking a day fills the segments and closes the popup", async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        defaultValue={[new CalendarDate(2026, 3, 14)]}
        label="Date"
        onValueChange={onValueChange}
        withCalendar
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Open calendar" }),
    );
    await userEvent.click(
      await screen.findByRole("button", { name: /March 20, 2026/ }),
    );
    await waitFor(() => expect(text()).toContain("3/20/2026"));
    expect(onValueChange.mock.calls.at(-1)?.[0].value[0].toString()).toBe(
      "2026-03-20",
    );
  });

  it("keeps the time of day when a new day is picked", async () => {
    render(
      <DateInput
        defaultValue={[new CalendarDateTime(2026, 3, 14, 9, 30)]}
        granularity="minute"
        label="Meeting"
        placeholderValue={new CalendarDateTime(2026, 1, 1, 9, 0)}
        withCalendar
      />,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Open calendar" }),
    );
    await userEvent.click(
      await screen.findByRole("button", { name: /March 20, 2026/ }),
    );
    await waitFor(() => expect(text()).toContain("3/20/2026"));
    expect(text()).toContain("9");
    expect(text()).toContain("30");
  });

  it("disabled fields cannot open the calendar", () => {
    render(<DateInput disabled label="Date" withCalendar />);
    expect(
      screen.getByRole("button", { name: "Open calendar" }),
    ).toBeDisabled();
  });
});

describe("Calendar dropdown caption", () => {
  it("uses the design-system Select for month and year", async () => {
    render(
      <Calendar
        captionLayout="dropdown"
        defaultValue={[new CalendarDate(2026, 3, 14)]}
      />,
    );
    expect(screen.getByRole("combobox", { name: "Month" })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Year" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("combobox", { name: "Month" }));
    await userEvent.click(await screen.findByRole("option", { name: "June" }));
    await waitFor(() =>
      expect(
        document.querySelector(
          "[data-slot=calendar-day-view] [data-part=view-trigger]",
        ),
      ).toBeNull(),
    );
    expect(
      await screen.findByRole("button", { name: /June 10, 2026/ }),
    ).toBeInTheDocument();
  });
});
