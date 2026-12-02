import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DateInput } from "./date-input";

const types = () =>
  [...document.querySelectorAll("[data-part=segment]")]
    .map((s) => s.getAttribute("data-type"))
    .filter((t) => t !== "literal");

describe("DateInput timeOnly", () => {
  it("shows hour, minute and AM/PM only", () => {
    render(<DateInput label="Time" timeOnly />);
    expect(types()).toEqual(["hour", "minute", "dayPeriod"]);
  });

  it("hourCycle 24 has no AM/PM", () => {
    render(<DateInput hourCycle={24} label="Time" timeOnly />);
    expect(types()).toEqual(["hour", "minute"]);
  });

  it("granularity hour shows only the hour", () => {
    render(
      <DateInput granularity="hour" hourCycle={24} label="Time" timeOnly />,
    );
    expect(types()).toEqual(["hour"]);
  });

  it("granularity second adds seconds", () => {
    render(
      <DateInput granularity="second" hourCycle={24} label="Time" timeOnly />,
    );
    expect(types()).toEqual(["hour", "minute", "second"]);
  });

  it("follows the locale clock style", () => {
    render(<DateInput label="Zeit" locale="de-DE" timeOnly />);
    expect(types()).toEqual(["hour", "minute"]);
  });

  it("arrow keys fill the segments and report a value", async () => {
    const onValueChange = vi.fn();
    render(<DateInput label="Time" onValueChange={onValueChange} timeOnly />);
    const segments = [
      ...document.querySelectorAll("[data-part=segment]"),
    ].filter((s) => s.getAttribute("data-type") !== "literal") as HTMLElement[];
    for (const seg of segments) {
      seg.focus();
      await userEvent.keyboard("{ArrowUp}");
    }
    await waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange.mock.calls.at(-1)?.[0].value).toHaveLength(1);
  });

  it("date inputs without timeOnly are unchanged", () => {
    render(<DateInput label="Date" />);
    expect(types()).toEqual(["month", "day", "year"]);
    expect(screen.getByText("Date")).toBeInTheDocument();
  });
});
