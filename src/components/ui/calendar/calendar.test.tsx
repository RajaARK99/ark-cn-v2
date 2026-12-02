import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Calendar, parseDate } from ".";

const march = [parseDate("2026-03-14")];
const day = (name: RegExp) => screen.getByRole("button", { name });
const title = (c: HTMLElement) =>
  c.querySelector("[data-slot=calendar-day-view] [data-part=view-trigger]")
    ?.textContent;

describe("Calendar", () => {
  it("shows the month of the value with weekday headings", () => {
    const { container } = render(<Calendar defaultValue={march} />);
    expect(title(container)).toBe("March 2026");
    expect(
      container.querySelectorAll("[data-slot=calendar-day-view] th"),
    ).toHaveLength(7);
    expect(day(/March 14, 2026/)).toHaveAttribute("data-selected");
  });

  it("selects a day and reports it", async () => {
    const onValueChange = vi.fn();
    render(<Calendar defaultValue={march} onValueChange={onValueChange} />);
    await userEvent.click(day(/March 20, 2026/));
    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls.at(-1)?.[0].value[0].toString()).toBe(
      "2026-03-20",
    );
    expect(day(/March 20, 2026/)).toHaveAttribute("data-selected");
  });

  it("moves to the next and previous month", async () => {
    const { container } = render(<Calendar defaultValue={march} />);
    const nav = (part: string) =>
      container.querySelector(
        `[data-slot=calendar-day-view] [data-part=${part}]`,
      ) as HTMLElement;
    await userEvent.click(nav("next-trigger"));
    await waitFor(() => expect(title(container)).toBe("April 2026"));
    await userEvent.click(nav("prev-trigger"));
    await userEvent.click(nav("prev-trigger"));
    await waitFor(() => expect(title(container)).toBe("February 2026"));
  });

  it("drills into months then years from the title", async () => {
    const { container } = render(<Calendar defaultValue={march} />);
    await userEvent.click(
      container.querySelector(
        "[data-slot=calendar-day-view] [data-part=view-trigger]",
      ) as HTMLElement,
    );
    await userEvent.click(await screen.findByText("Dec"));
    await waitFor(() => expect(title(container)).toBe("December 2026"));
  });

  it("multiple mode toggles several days", async () => {
    render(<Calendar defaultValue={march} selectionMode="multiple" />);
    await userEvent.click(day(/March 16, 2026/));
    expect(day(/March 14, 2026/)).toHaveAttribute("data-selected");
    expect(day(/March 16, 2026/)).toHaveAttribute("data-selected");
    await userEvent.click(day(/March 14, 2026/));
    expect(day(/March 14, 2026/)).not.toHaveAttribute("data-selected");
  });

  it("range mode marks start, end and the days between", async () => {
    render(<Calendar defaultFocusedValue={march[0]} selectionMode="range" />);
    await userEvent.click(day(/March 10, 2026/));
    await userEvent.click(day(/March 13, 2026/));
    await waitFor(() =>
      expect(day(/March 10, 2026/)).toHaveAttribute("data-range-start"),
    );
    expect(day(/March 13, 2026/)).toHaveAttribute("data-range-end");
    expect(day(/March 11, 2026/)).toHaveAttribute("data-in-range");
  });

  it("disables days outside min and max", () => {
    render(
      <Calendar
        defaultValue={march}
        max={parseDate("2026-03-20")}
        min={parseDate("2026-03-10")}
      />,
    );
    expect(day(/March 5, 2026/)).toHaveAttribute("data-disabled");
    expect(day(/March 25, 2026/)).toHaveAttribute("data-disabled");
    expect(day(/March 15, 2026/)).not.toHaveAttribute("data-disabled");
  });

  it("marks unavailable days and refuses them", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        defaultValue={march}
        isDateUnavailable={(d) => d.day === 18}
        onValueChange={onValueChange}
      />,
    );
    expect(day(/March 18, 2026/)).toHaveAttribute("data-unavailable");
    await userEvent.click(day(/March 18, 2026/));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("shows week numbers when asked", () => {
    const { container } = render(
      <Calendar defaultValue={march} showWeekNumbers />,
    );
    expect(
      container.querySelectorAll("[data-type=week-number]").length,
    ).toBeGreaterThanOrEqual(5);
  });

  it("shows two months side by side", () => {
    const { container } = render(
      <Calendar defaultValue={march} numOfMonths={2} />,
    );
    const dayView = container.querySelector(
      "[data-slot=calendar-day-view]",
    ) as HTMLElement;
    expect(dayView).toHaveTextContent("March 2026");
    expect(dayView).toHaveTextContent("April 2026");
  });

  it("dropdown caption offers month and year selects", () => {
    render(<Calendar captionLayout="dropdown" defaultValue={march} />);
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
  });

  it("respects the locale", () => {
    const { container } = render(
      <Calendar defaultValue={march} locale="de-DE" />,
    );
    expect(title(container)).toBe("März 2026");
  });

  it("disabled calendars ignore clicks", async () => {
    const onValueChange = vi.fn();
    render(
      <Calendar defaultValue={march} disabled onValueChange={onValueChange} />,
    );
    await userEvent.click(day(/March 20, 2026/));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("is keyboard operable with the arrow keys", async () => {
    render(<Calendar defaultValue={march} />);
    day(/March 14, 2026/).focus();
    await userEvent.keyboard("{ArrowRight}{Enter}");
    expect(day(/March 15, 2026/)).toHaveAttribute("data-selected");
  });
});
