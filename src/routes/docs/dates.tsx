import { toZoned } from "@internationalized/date";
import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  CalendarDate,
  CalendarDateTime,
  type DateValue,
  getLocalTimeZone,
  parseDate,
  today,
} from "@/components/ui/calendar";
import { DateInput } from "@/components/ui/date-input";
import { DatePicker } from "@/components/ui/date-picker";
import { Tag } from "@/components/ui/tag";

export const Route = createFileRoute("/docs/dates")({
  component: DatesDocs,
});

function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Value({ value }: { value: DateValue[] }) {
  return (
    <p className="mt-2 text-muted-foreground text-sm">
      Value:{" "}
      <code className="text-foreground">
        {value.length ? value.map((d) => d.toString()).join(", ") : "none"}
      </code>
    </p>
  );
}

const now = () => today(getLocalTimeZone());

/** "03/2026" <-> CalendarDate, for month pickers that show and parse only month and year. */
const monthFormat = (d: DateValue) =>
  `${String(d.month).padStart(2, "0")}/${d.year}`;
const monthParse = (text: string) => {
  const m = /^(\d{1,2})\/(\d{4})$/.exec(text.trim());
  return m ? new CalendarDate(Number(m[2]), Number(m[1]), 1) : undefined;
};
const yearFormat = (d: DateValue) => String(d.year);
const yearParse = (text: string) =>
  /^\d{4}$/.test(text.trim())
    ? new CalendarDate(Number(text.trim()), 1, 1)
    : undefined;

function MonthRange({ view }: { view: "month" | "year" }) {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div>
      <Calendar
        defaultView={view}
        minView={view}
        onValueChange={(d) => setValue(d.value)}
        selectionMode="range"
        value={value}
      />
      <Value value={value} />
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");
/** A time of day as a value for DateInput (the date part is ignored). */
const at = (hour: number, minute = 0, second = 0) =>
  toZoned(
    new CalendarDateTime(2000, 1, 1, hour, minute, second),
    getLocalTimeZone(),
  );
const clock = (d?: DateValue) =>
  d && "hour" in d ? `${pad(d.hour)}:${pad(d.minute)}` : "none";

function TimeValue({ value }: { value: DateValue[] }) {
  return (
    <p className="mt-2 text-muted-foreground text-sm">
      Value: <code className="text-foreground">{clock(value[0])}</code>
    </p>
  );
}

function DateAndTime() {
  const [date, setDate] = useState<DateValue[]>([]);
  const [time, setTime] = useState<DateValue[]>([at(9, 0)]);
  return (
    <div className="flex max-w-md flex-wrap items-end gap-3">
      <DatePicker
        className="min-w-44 flex-1"
        label="Date"
        onValueChange={(d) => setDate(d.value)}
        value={date}
      />
      <DateInput
        className="w-40"
        label="Time"
        onValueChange={(d) => setTime(d.value)}
        timeOnly
        value={time}
      />
      <p className="basis-full text-muted-foreground text-sm">
        Selected:{" "}
        <code className="text-foreground">
          {date[0] ? `${date[0].toString()} ${clock(time[0])}` : "none"}
        </code>
      </p>
    </div>
  );
}

function ControlledTime() {
  const [value, setValue] = useState<DateValue[]>([at(14, 30)]);
  return (
    <div className="flex max-w-xs flex-col gap-2">
      <DateInput
        label="Reminder"
        onValueChange={(d) => setValue(d.value)}
        timeOnly
        value={value}
      />
      <TimeValue value={value} />
      <div className="flex gap-2">
        {[
          [9, 0],
          [13, 0],
          [18, 30],
        ].map(([h, m]) => (
          <Button
            key={`${h}:${m}`}
            onClick={() => setValue([at(h as number, m as number)])}
            size="sm"
            variant="outline"
          >
            {pad(h as number)}:{pad(m as number)}
          </Button>
        ))}
        <Button onClick={() => setValue([])} size="sm" variant="ghost">
          Clear
        </Button>
      </div>
    </div>
  );
}

function TimeRange() {
  const [start, setStart] = useState<DateValue[]>([at(9, 0)]);
  const [end, setEnd] = useState<DateValue[]>([at(17, 0)]);
  const invalid =
    start[0] !== undefined &&
    end[0] !== undefined &&
    clock(end[0]) <= clock(start[0]);
  return (
    <div className="flex max-w-md flex-col gap-2">
      <div className="flex items-end gap-2">
        <DateInput
          invalid={invalid}
          label="From"
          onValueChange={(d) => setStart(d.value)}
          timeOnly
          value={start}
        />
        <span aria-hidden="true" className="pb-1.5 text-muted-foreground">
          –
        </span>
        <DateInput
          invalid={invalid}
          label="To"
          onValueChange={(d) => setEnd(d.value)}
          timeOnly
          value={end}
        />
      </div>
      <p
        className={
          invalid
            ? "text-destructive-foreground text-sm"
            : "text-muted-foreground text-sm"
        }
      >
        {invalid
          ? "End must be after start."
          : `Open ${clock(start[0])} to ${clock(end[0])}.`}
      </p>
    </div>
  );
}

function ControlledCalendar() {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div>
      <Calendar onValueChange={(d) => setValue(d.value)} value={value} />
      <Value value={value} />
    </div>
  );
}

function RangeCalendar({ months = 1 }: { months?: number }) {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div>
      <Calendar
        numOfMonths={months}
        onValueChange={(d) => setValue(d.value)}
        selectionMode="range"
        value={value}
      />
      <Value value={value} />
    </div>
  );
}

function MultipleCalendar() {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div className="flex flex-col gap-3">
      <Calendar
        onValueChange={(d) => setValue(d.value)}
        selectionMode="multiple"
        value={value}
      />
      <div className="flex min-h-6 flex-wrap gap-2">
        {value.map((d) => (
          <Tag
            key={d.toString()}
            onRemove={() =>
              setValue((v) => v.filter((x) => x.toString() !== d.toString()))
            }
          >
            {d.toString()}
          </Tag>
        ))}
      </div>
    </div>
  );
}

function ControlledPicker() {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div>
      <DatePicker
        label="Appointment"
        onValueChange={(d) => setValue(d.value)}
        value={value}
      />
      <Value value={value} />
      <div className="mt-2 flex gap-2">
        <Button onClick={() => setValue([now()])} size="sm" variant="outline">
          Set today
        </Button>
        <Button onClick={() => setValue([])} size="sm" variant="outline">
          Reset
        </Button>
      </div>
    </div>
  );
}

function PresetPicker() {
  const [value, setValue] = useState<DateValue[]>([]);
  const t = now();
  return (
    <div>
      <DatePicker
        label="Report period"
        numOfMonths={2}
        onValueChange={(d) => setValue(d.value)}
        presets={[
          { label: "Today", value: [t, t] },
          { label: "Last 7 days", value: "last7Days" },
          { label: "Last 30 days", value: "last30Days" },
          { label: "This month", value: "thisMonth" },
          { label: "Last month", value: "lastMonth" },
          { label: "This year", value: "thisYear" },
        ]}
        selectionMode="range"
        value={value}
      />
      <Value value={value} />
    </div>
  );
}

function DateTimeInput() {
  const [value, setValue] = useState<DateValue[]>([]);
  return (
    <div>
      <DateInput
        description="Hour and minute segments."
        granularity="minute"
        label="Meeting starts"
        onValueChange={(d) => setValue(d.value)}
        placeholderValue={new CalendarDateTime(2026, 1, 1, 9, 0)}
        value={value}
      />
      <Value value={value} />
    </div>
  );
}

function DatesDocs() {
  const t = now();
  const weekend = (date: DateValue) => {
    const d = date.toDate(getLocalTimeZone()).getDay();
    return d === 0 || d === 6;
  };
  const booked = [t.add({ days: 2 }), t.add({ days: 3 }), t.add({ days: 9 })];
  const isBooked = (date: DateValue) =>
    booked.some((b) => b.compare(date) === 0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Date and calendar</h1>
      <p className="mt-2 text-muted-foreground">
        Calendar (always visible), DatePicker (field + popup) and DateInput
        (editable segments). Values are <code>DateValue</code>s: build them with{" "}
        <code>parseDate("2026-03-14")</code>, <code>new CalendarDate(...)</code>{" "}
        or <code>today(getLocalTimeZone())</code>.
      </p>

      <h2 className="mt-12 border-b pb-2 text-2xl font-semibold">Calendar</h2>

      <Example id="cal-basic" title="Basic">
        <Calendar />
      </Example>

      <Example
        id="cal-controlled"
        note="Control with value and onValueChange."
        title="Controlled"
      >
        <ControlledCalendar />
      </Example>

      <Example
        id="cal-default"
        note="defaultValue opens on that month with the date selected."
        title="Default value"
      >
        <Calendar defaultValue={[parseDate("2026-03-14")]} />
      </Example>

      <Example
        id="cal-multiple"
        note='selectionMode="multiple": click days to add or remove them.'
        title="Multiple dates"
      >
        <MultipleCalendar />
      </Example>

      <Example
        id="cal-range"
        note='selectionMode="range": click a start and an end day.'
        title="Date range"
      >
        <RangeCalendar />
      </Example>

      <Example
        id="cal-range-2"
        note="numOfMonths shows several months side by side."
        title="Range, two months"
      >
        <RangeCalendar months={2} />
      </Example>

      <Example
        id="cal-dropdown"
        note='captionLayout="dropdown": month and year selects for fast jumps.'
        title="Month and year dropdowns"
      >
        <Calendar captionLayout="dropdown" />
      </Example>

      <Example
        id="cal-week-numbers"
        note="showWeekNumbers adds a week-of-year column."
        title="Week numbers"
      >
        <Calendar showWeekNumbers />
      </Example>

      <Example
        id="cal-fixed-weeks"
        note="fixedWeeks always shows six rows so the height never jumps."
        title="Fixed weeks"
      >
        <Calendar fixedWeeks />
      </Example>

      <Example
        id="cal-monday"
        note="startOfWeek: 1 starts the week on Monday."
        title="Week starts on Monday"
      >
        <Calendar startOfWeek={1} />
      </Example>

      <Example
        id="cal-minmax"
        note="min and max disable everything outside the window (here: 5 days back to 20 days ahead)."
        title="Min and max"
      >
        <Calendar max={t.add({ days: 20 })} min={t.subtract({ days: 5 })} />
      </Example>

      <Example
        id="cal-unavailable"
        note="isDateUnavailable marks days that cannot be picked (struck through). Here: weekends."
        title="Unavailable days"
      >
        <Calendar isDateUnavailable={weekend} />
      </Example>

      <Example
        id="cal-booked"
        note="Specific booked dates are unavailable."
        title="Booked dates"
      >
        <Calendar isDateUnavailable={isBooked} />
      </Example>

      <Example
        id="cal-outside"
        note="outsideDaySelectable lets you pick the faded days from adjacent months."
        title="Outside days selectable"
      >
        <Calendar outsideDaySelectable />
      </Example>

      <Example
        id="cal-states"
        note="disabled and readOnly."
        title="Disabled and read-only"
      >
        <div className="flex flex-wrap gap-4">
          <Calendar defaultValue={[t]} disabled />
          <Calendar defaultValue={[t]} readOnly />
        </div>
      </Example>

      <Example
        id="cal-locale"
        note="locale changes month and weekday names and the first weekday."
        title="Locales"
      >
        <div className="flex flex-wrap gap-4">
          <Calendar locale="de-DE" />
          <Calendar locale="ja-JP" />
          <Calendar locale="ar-EG" />
        </div>
      </Example>

      <Example
        id="cal-view"
        note='defaultView="year" / "month" opens on the year or month grid; minView stops the drill-down.'
        title="Month and year views"
      >
        <div className="flex flex-wrap gap-4">
          <Calendar defaultView="month" />
          <Calendar defaultView="year" />
        </div>
      </Example>

      <Example
        id="cal-month-picker"
        note='defaultView="month" with minView="month" makes a month picker.'
        title="Month picker"
      >
        <Calendar defaultView="month" minView="month" />
      </Example>

      <Example
        id="cal-year-picker"
        note='defaultView="year" with minView="year" makes a year picker.'
        title="Year picker"
      >
        <Calendar defaultView="year" minView="year" />
      </Example>

      <Example
        id="cal-month-range"
        note="Pick a start and end month."
        title="Month range"
      >
        <MonthRange view="month" />
      </Example>

      <Example
        id="cal-year-range"
        note="Pick a start and end year."
        title="Year range"
      >
        <MonthRange view="year" />
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">
        Date picker
      </h2>

      <Example id="dp-basic" title="Basic">
        <DatePicker label="Date" placeholder="mm/dd/yyyy" />
      </Example>

      <Example
        id="dp-controlled"
        note="Type a date or pick one; value and onValueChange keep it in your state."
        title="Controlled"
      >
        <ControlledPicker />
      </Example>

      <Example
        id="dp-default"
        note="defaultValue, with the clear button."
        title="Default value and clear"
      >
        <DatePicker defaultValue={[parseDate("2026-03-14")]} label="Birthday" />
      </Example>

      <Example id="dp-sizes" title="Sizes">
        <div className="flex max-w-sm flex-col gap-3">
          <DatePicker inputLabel="Small" size="sm" />
          <DatePicker inputLabel="Default" />
          <DatePicker inputLabel="Large" size="lg" />
        </div>
      </Example>

      <Example
        id="dp-range"
        note='selectionMode="range" shows two fields joined by a dash.'
        title="Date range"
      >
        <DatePicker label="Stay" selectionMode="range" />
      </Example>

      <Example
        id="dp-range-2"
        note="Two months in the popup."
        title="Range with two months"
      >
        <DatePicker
          className="max-w-md"
          label="Trip dates"
          numOfMonths={2}
          selectionMode="range"
        />
      </Example>

      <Example
        id="dp-multiple"
        note='selectionMode="multiple": pick several days; the popup stays open (closeOnSelect={false}).'
        title="Multiple dates"
      >
        <DatePicker
          closeOnSelect={false}
          label="Available days"
          selectionMode="multiple"
        />
      </Example>

      <Example
        id="dp-presets"
        note="presets add quick picks beside the calendar: explicit dates or names like last7Days."
        title="Presets"
      >
        <PresetPicker />
      </Example>

      <Example
        id="dp-dropdown"
        note='captionLayout="dropdown" in the popup, handy for birthdays.'
        title="Month and year dropdowns"
      >
        <DatePicker captionLayout="dropdown" label="Date of birth" />
      </Example>

      <Example
        id="dp-minmax"
        note="Only the next 30 days can be picked."
        title="Min and max"
      >
        <DatePicker label="Delivery" max={t.add({ days: 30 })} min={t} />
      </Example>

      <Example
        id="dp-unavailable"
        note="Weekends are unavailable."
        title="Unavailable days"
      >
        <DatePicker isDateUnavailable={weekend} label="Business day" />
      </Example>

      <Example
        id="dp-months"
        note='minView="month" with a custom format and parse: the field shows and accepts "MM/yyyy".'
        title="Month picker"
      >
        <DatePicker
          defaultView="month"
          format={monthFormat}
          label="Billing month"
          minView="month"
          parse={monthParse}
          placeholder="mm/yyyy"
        />
      </Example>

      <Example
        id="dp-month-range"
        note="Two month fields for a range of months."
        title="Month range picker"
      >
        <DatePicker
          defaultView="month"
          format={monthFormat}
          label="Reporting months"
          minView="month"
          parse={monthParse}
          placeholder="mm/yyyy"
          selectionMode="range"
        />
      </Example>

      <Example
        id="dp-years"
        note='minView="year": pick a year; the field shows "yyyy".'
        title="Year picker"
      >
        <DatePicker
          defaultView="year"
          format={yearFormat}
          label="Graduation year"
          minView="year"
          parse={yearParse}
          placeholder="yyyy"
        />
      </Example>

      <Example
        id="dp-year-range"
        note="Two year fields for a range of years."
        title="Year range picker"
      >
        <DatePicker
          defaultView="year"
          format={yearFormat}
          label="Years active"
          minView="year"
          parse={yearParse}
          placeholder="yyyy"
          selectionMode="range"
        />
      </Example>

      <Example
        id="dp-datetime"
        note="A DatePicker beside a TimeInput."
        title="Date and time"
      >
        <DateAndTime />
      </Example>

      <Example
        id="dp-locale"
        note="Typed text is parsed in the locale's format."
        title="Locale"
      >
        <DatePicker label="Datum" locale="de-DE" placeholder="TT.MM.JJJJ" />
      </Example>

      <Example
        id="dp-footer"
        note="footer adds content under the calendar, e.g. a shortcut."
        title="With footer"
      >
        <DatePicker
          footer={
            <p className="text-center text-muted-foreground text-xs">
              Bookings close at 18:00.
            </p>
          }
          label="Pickup"
        />
      </Example>

      <Example
        id="dp-states"
        note="invalid, disabled, read-only and required."
        title="States"
      >
        <div className="flex max-w-sm flex-col gap-3">
          <DatePicker
            defaultValue={[parseDate("2026-03-14")]}
            invalid
            label="Invalid"
          />
          <DatePicker disabled label="Disabled" />
          <DatePicker
            defaultValue={[parseDate("2026-03-14")]}
            label="Read-only"
            readOnly
          />
          <DatePicker label="Required" required />
        </div>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Date input</h2>

      <Example
        id="di-basic"
        note="Type digits; arrow keys step; Tab moves between segments."
        title="Basic"
      >
        <DateInput label="Date" />
      </Example>

      <Example
        id="di-calendar"
        note="withCalendar adds a button that opens a calendar editing the same value."
        title="With date picker"
      >
        <DateInput label="Departure" withCalendar />
      </Example>

      <Example
        id="di-calendar-time"
        note="Picking a day in the calendar keeps the time already typed."
        title="Date and time with date picker"
      >
        <DateInput
          defaultValue={[new CalendarDateTime(2026, 3, 14, 9, 30)]}
          granularity="minute"
          label="Meeting"
          placeholderValue={new CalendarDateTime(2026, 1, 1, 9, 0)}
          withCalendar
        />
      </Example>

      <Example id="di-default" title="Default value">
        <DateInput
          defaultValue={[new CalendarDate(2026, 3, 14)]}
          label="Start date"
        />
      </Example>

      <Example
        id="di-datetime"
        note="granularity=minute adds hour and minute."
        title="Date and time"
      >
        <DateTimeInput />
      </Example>

      <Example id="di-minmax" title="Min and max">
        <DateInput
          description="Within the next 30 days."
          label="Check-in"
          max={t.add({ days: 30 })}
          min={t}
        />
      </Example>

      <Example id="di-sizes" title="Sizes">
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput label="Small" size="sm" />
          <DateInput label="Default" />
          <DateInput label="Large" size="lg" />
        </div>
      </Example>

      <Example id="di-locale" title="Locales">
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput label="Deutsch" locale="de-DE" />
          <DateInput label="日本語" locale="ja-JP" />
        </div>
      </Example>

      <Example
        id="di-states"
        note="invalid, disabled and read-only."
        title="States"
      >
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput
            defaultValue={[new CalendarDate(2026, 3, 14)]}
            invalid
            label="Invalid"
          />
          <DateInput disabled label="Disabled" />
          <DateInput
            defaultValue={[new CalendarDate(2026, 3, 14)]}
            label="Read-only"
            readOnly
          />
        </div>
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Time input</h2>
      <p className="mt-2 text-muted-foreground text-sm">
        Time of day with DateInput: add <code>timeOnly</code> to hide the date
        segments. Choose the format with <code>hourCycle</code> and the
        precision with <code>granularity</code>.
      </p>

      <Example
        id="ti-basic"
        note="Follows the locale: 12-hour with AM/PM for en-US."
        title="Time only"
      >
        <DateInput label="Time" timeOnly />
      </Example>

      <Example
        id="ti-24"
        note="hourCycle={24} for a 24-hour clock."
        title="24-hour"
      >
        <DateInput hourCycle={24} label="Time" timeOnly />
      </Example>

      <Example
        id="ti-default"
        note="defaultValue takes a time of day (a DateValue with a time)."
        title="Default value"
      >
        <DateInput defaultValue={[at(7, 30)]} label="Alarm" timeOnly />
      </Example>

      <Example
        id="ti-controlled"
        note="Control it with value and onValueChange."
        title="Controlled"
      >
        <ControlledTime />
      </Example>

      <Example
        id="ti-granularity"
        note="granularity: hour, minute (default) or second."
        title="Granularity"
      >
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput granularity="hour" label="Hour" timeOnly />
          <DateInput granularity="minute" label="Minute" timeOnly />
          <DateInput
            defaultValue={[at(12, 0, 0)]}
            granularity="second"
            hourCycle={24}
            label="Second"
            timeOnly
          />
        </div>
      </Example>

      <Example id="ti-sizes" title="Sizes">
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput label="Small" size="sm" timeOnly />
          <DateInput label="Default" timeOnly />
          <DateInput label="Large" size="lg" timeOnly />
        </div>
      </Example>

      <Example
        id="ti-locale"
        note="locale picks the clock style and separators."
        title="Locales"
      >
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput label="Deutsch" locale="de-DE" timeOnly />
          <DateInput label="日本語" locale="ja-JP" timeOnly />
        </div>
      </Example>

      <Example
        id="ti-range"
        note="Two fields; the end is checked against the start."
        title="Time range"
      >
        <TimeRange />
      </Example>

      <Example
        id="ti-datetime"
        note="A DatePicker beside a time-only DateInput."
        title="Date and time"
      >
        <DateAndTime />
      </Example>

      <Example id="ti-states" title="States">
        <div className="flex max-w-sm flex-col gap-3">
          <DateInput
            defaultValue={[at(8, 0)]}
            disabled
            label="Disabled"
            timeOnly
          />
          <DateInput
            defaultValue={[at(8, 0)]}
            label="Read-only"
            readOnly
            timeOnly
          />
          <DateInput
            defaultValue={[at(8, 0)]}
            invalid
            label="Invalid"
            timeOnly
          />
        </div>
      </Example>
    </main>
  );
}
