import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { createDataTableColumns, DataTable } from "./data-table";

interface Person {
  id: string;
  name: string;
  age: number;
}

const people: Person[] = [
  { age: 31, id: "1", name: "Ada" },
  { age: 45, id: "2", name: "Grace" },
  { age: 28, id: "3", name: "Linus" },
  { age: 52, id: "4", name: "Alan" },
  { age: 39, id: "5", name: "Margaret" },
  { age: 24, id: "6", name: "Dennis" },
  { age: 60, id: "7", name: "Barbara" },
];

const col = createDataTableColumns<Person>();
const columns = col.columns([
  col.accessor("name", { header: "Name", meta: { label: "Full name" } }),
  col.accessor("age", { header: "Age", meta: { align: "end" } }),
]);

function Demo(props: Partial<React.ComponentProps<typeof DataTable<Person>>>) {
  return (
    <DataTable
      columns={columns}
      data={people}
      getRowId={(r) => r.id}
      label="People"
      pageSize={3}
      {...props}
    />
  );
}

const names = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((r) => within(r).getAllByRole("cell")[0]?.textContent);

describe("DataTable (TanStack Table)", () => {
  it("renders a named table with one page of rows", () => {
    render(<Demo />);
    expect(screen.getByRole("table", { name: "People" })).toBeInTheDocument();
    expect(names()).toEqual(["Ada", "Grace", "Linus"]);
    expect(screen.getByText("1–3 of 7")).toBeInTheDocument();
  });

  it("pages through the rows", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(names()).toEqual(["Alan", "Margaret", "Dennis"]);
    expect(screen.getByText("4–6 of 7")).toBeInTheDocument();
  });

  it("sorts ascending, then descending, then back to the original order", async () => {
    render(<Demo pageSize={10} />);
    await userEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(names()[0]).toBe("Ada");
    expect(names()[1]).toBe("Alan");
    expect(screen.getByRole("columnheader", { name: "Name" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
    await userEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(names()[0]).toBe("Margaret");
    await userEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(names()[0]).toBe("Ada");
    expect(names()[1]).toBe("Grace");
  });

  it("sorts numbers numerically", async () => {
    render(<Demo pageSize={10} />);
    await userEvent.click(screen.getByRole("button", { name: "Age" }));
    expect(names()[0]).toBe("Dennis");
    expect(names().at(-1)).toBe("Barbara");
  });

  it("searches every column", async () => {
    render(<Demo searchable />);
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search" }),
      "grace",
    );
    expect(names()).toEqual(["Grace"]);
  });

  it("shows an empty message when nothing matches", async () => {
    render(<Demo emptyMessage="Nobody here" searchable />);
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search" }),
      "zzz",
    );
    expect(screen.getByText("Nobody here")).toBeInTheDocument();
  });

  it("selects rows with checkboxes", async () => {
    render(<Demo selectable />);
    await userEvent.click(
      screen.getAllByRole("checkbox", { name: "Select row" })[1] as HTMLElement,
    );
    expect(screen.getByText("1 of 7 selected")).toBeInTheDocument();
    expect(screen.getAllByRole("row")[2]).toHaveAttribute(
      "data-state",
      "selected",
    );
  });

  it("the header checkbox selects and clears the rows on the page", async () => {
    render(<Demo selectable />);
    const all = screen.getByRole("checkbox", {
      name: "Select all rows on this page",
    });
    await userEvent.click(all);
    expect(screen.getByText("3 of 7 selected")).toBeInTheDocument();
    await userEvent.click(all);
    expect(screen.getByText("0 of 7 selected")).toBeInTheDocument();
  });

  it("selection can be controlled", async () => {
    const onRowSelectionChange = vi.fn();
    render(
      <Demo
        onRowSelectionChange={onRowSelectionChange}
        rowSelection={{ "1": true }}
        selectable
      />,
    );
    expect(screen.getAllByRole("row")[1]).toHaveAttribute(
      "data-state",
      "selected",
    );
    await userEvent.click(
      screen.getAllByRole("checkbox", { name: "Select row" })[1] as HTMLElement,
    );
    expect(onRowSelectionChange).toHaveBeenLastCalledWith({
      "1": true,
      "2": true,
    });
  });

  it("offers page sizes", async () => {
    render(<Demo pageSizes={[3, 5]} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "5" }));
    expect(await screen.findByText("1–5 of 7")).toBeInTheDocument();
  });

  it("hides and shows columns from the Columns menu", async () => {
    render(<Demo columnToggle />);
    expect(
      screen.getByRole("columnheader", { name: "Age" }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /columns/i }));
    await userEvent.click(
      await screen.findByRole("menuitemcheckbox", { name: "Age" }),
    );
    expect(screen.queryByRole("columnheader", { name: "Age" })).toBeNull();
  });

  it("uses meta.label in the Columns menu", async () => {
    render(<Demo columnToggle />);
    await userEvent.click(screen.getByRole("button", { name: /columns/i }));
    expect(
      await screen.findByRole("menuitemcheckbox", { name: "Full name" }),
    ).toBeInTheDocument();
  });

  it("renders a toolbar function with the table instance", () => {
    render(
      <Demo
        toolbar={(table) => (
          <span>rows: {table.getFilteredRowModel().rows.length}</span>
        )}
      />,
    );
    expect(screen.getByText("rows: 7")).toBeInTheDocument();
  });
});
