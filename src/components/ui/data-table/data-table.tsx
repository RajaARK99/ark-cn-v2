import {
  type ColumnDef,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  type ReactTable,
  type Row,
  type RowData,
  type RowSelectionState,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Columns3Icon, SearchIcon } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";
import { Input } from "../input";
import { Pagination } from "../pagination";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";

/**
 * The TanStack Table features the DataTable registers: sorting, global search, row selection,
 * pagination and column visibility. Build your own table with `useTable({ features: dataTableFeatures, ... })`
 * and render it with `DataTableView`, `DataTablePagination` and `DataTableViewOptions`.
 */
export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnMeta: {} as {
    /** Name shown in the column menu (defaults to a text header, else the column id). */
    label?: string;
    /** Align the column (use `end` for numbers). */
    align?: "start" | "end";
  },
  columnVisibilityFeature,
  filterFns: { includesString: filterFn_includesString },
  filteredRowModel: createFilteredRowModel(),
  globalFilteringFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  sortedRowModel: createSortedRowModel(),
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableColumnDef<T extends RowData> = ColumnDef<
  DataTableFeatures,
  T
>;
export type DataTableInstance<T extends RowData> = ReactTable<
  DataTableFeatures,
  T
>;

/** `const col = createDataTableColumns<Person>(); col.accessor("name", { header: "Name" })`. */
export function createDataTableColumns<T extends RowData>() {
  return createColumnHelper<DataTableFeatures, T>();
}

const defaultLabels = {
  columns: "Columns",
  next: "Next page",
  pageSize: "Rows per page",
  previous: "Previous page",
  selectAll: "Select all rows on this page",
  selectRow: "Select row",
};
export type DataTableLabels = typeof defaultLabels;

/** The selection checkbox column. */
function selectionColumn<T extends RowData>(
  selectAll: string,
  selectRow: string,
): DataTableColumnDef<T> {
  return {
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={({ checked }) => row.toggleSelected(checked === true)}
      >
        <span className="sr-only">{selectRow}</span>
      </Checkbox>
    ),
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
        }
        onCheckedChange={({ checked }) =>
          table.toggleAllPageRowsSelected(checked === true)
        }
      >
        <span className="sr-only">{selectAll}</span>
      </Checkbox>
    ),
    id: "select",
    meta: { label: "Select" },
  };
}

export interface DataTableProps<T extends RowData> {
  data: T[];
  /** TanStack column definitions. Keep the array stable (module scope or `useMemo`). */
  columns: DataTableColumnDef<T>[];
  /** Stable id of a row; defaults to its index. */
  getRowId?: (row: T, index: number) => string;
  /** Accessible name of the table. */
  label: string;
  /** Adds a checkbox column. */
  selectable?: boolean;
  /** Selected rows by id (controlled). */
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (selection: RowSelectionState) => void;
  /** Shows a search box that filters every column. */
  searchable?: boolean;
  searchPlaceholder?: string;
  searchLabel?: string;
  /** Shows a menu to hide and show columns. */
  columnToggle?: boolean;
  pageSize?: number;
  /** Offers these page sizes in a select. */
  pageSizes?: number[];
  /** Shown when no rows match. */
  emptyMessage?: ReactNode;
  /** Extra toolbar content, or a function that receives the table instance. */
  toolbar?: ReactNode | ((table: DataTableInstance<T>) => ReactNode);
  className?: string;
  labels?: Partial<DataTableLabels>;
}

/**
 * A data grid built on TanStack Table v9 with the design system's Table, Checkbox, Input, Select
 * and Pagination. Pass `data` and TanStack `columns` (see `createDataTableColumns`); sorting
 * (click a header), search, selection, column visibility and paging come ready. For full control
 * use `useTable({ features: dataTableFeatures, ... })` with `DataTableView`.
 */
export function DataTable<T extends RowData>({
  data,
  columns,
  getRowId,
  label,
  selectable = false,
  rowSelection,
  onRowSelectionChange,
  searchable = false,
  searchPlaceholder = "Search…",
  searchLabel = "Search",
  columnToggle = false,
  pageSize = 5,
  pageSizes,
  emptyMessage = "No results.",
  toolbar,
  className,
  labels: overrides,
}: DataTableProps<T>) {
  const labels = { ...defaultLabels, ...overrides };
  const { selectAll, selectRow } = labels;
  const allColumns = useMemo(
    () =>
      selectable
        ? [selectionColumn<T>(selectAll, selectRow), ...columns]
        : columns,
    [selectable, columns, selectAll, selectRow],
  );
  const table = useTable({
    columns: allColumns,
    data,
    features: dataTableFeatures,
    getRowId,
    globalFilterFn: "includesString",
    sortDescFirst: false,
    initialState: { pagination: { pageIndex: 0, pageSize } },
    ...(rowSelection !== undefined
      ? {
          onRowSelectionChange: (updater) => {
            const next =
              typeof updater === "function" ? updater(rowSelection) : updater;
            onRowSelectionChange?.(next);
          },
          state: { rowSelection },
        }
      : {}),
  });

  const toolbarContent =
    typeof toolbar === "function" ? toolbar(table) : toolbar;

  return (
    <div
      className={cn("flex flex-col gap-3", className)}
      data-slot="data-table"
    >
      {(searchable || columnToggle || toolbarContent) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {searchable ? (
            <div className="relative w-full max-w-xs">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label={searchLabel}
                className="[&_input]:ps-9"
                onChange={(e) => table.setGlobalFilter(e.target.value)}
                placeholder={searchPlaceholder}
                type="search"
                value={(table.state.globalFilter as string | undefined) ?? ""}
              />
            </div>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            {toolbarContent}
            {columnToggle && (
              <DataTableViewOptions label={labels.columns} table={table} />
            )}
          </div>
        </div>
      )}
      <DataTableView emptyMessage={emptyMessage} label={label} table={table} />
      <DataTablePagination
        labels={labels}
        pageSizes={pageSizes}
        selectable={selectable}
        table={table}
      />
    </div>
  );
}

/** Renders any table made with `dataTableFeatures`: header, body and the empty state. */
export function DataTableView<T extends RowData>({
  table,
  label,
  emptyMessage = "No results.",
}: {
  table: DataTableInstance<T>;
  label: string;
  emptyMessage?: ReactNode;
}) {
  const rows = table.getRowModel().rows as Row<DataTableFeatures, T>[];
  const columnCount = table.getVisibleLeafColumns().length;
  return (
    <Table aria-label={label}>
      <TableHeader>
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => {
              const column = header.column;
              const sorted = column.getIsSorted();
              const canSort = column.getCanSort();
              return (
                <TableHead
                  className={cn(
                    column.columnDef.meta?.align === "end" && "text-end",
                    column.id === "select" && "w-10",
                  )}
                  key={header.id}
                  onSort={
                    canSort ? () => column.toggleSorting(undefined) : undefined
                  }
                  sort={
                    sorted === "asc"
                      ? "ascending"
                      : sorted === "desc"
                        ? "descending"
                        : undefined
                  }
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell
              className="h-24 text-center text-muted-foreground"
              colSpan={columnCount}
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow
              data-state={row.getIsSelected() ? "selected" : undefined}
              key={row.id}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  className={cn(
                    cell.column.columnDef.meta?.align === "end" &&
                      "text-end tabular-nums",
                  )}
                  key={cell.id}
                >
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}

/** Row count (or selection count), page size select and page buttons. */
export function DataTablePagination<T extends RowData>({
  table,
  pageSizes,
  selectable = false,
  labels: overrides,
}: {
  table: DataTableInstance<T>;
  pageSizes?: number[];
  /** Show "N of M selected" instead of the row range. */
  selectable?: boolean;
  labels?: Partial<DataTableLabels>;
}) {
  const labels = { ...defaultLabels, ...overrides };
  const { pageIndex, pageSize } = table.state.pagination;
  const total = table.getFilteredRowModel().rows.length;
  const shown = table.getRowModel().rows.length;
  const start = pageIndex * pageSize;
  const sizes = useMemo(
    () =>
      createListCollection({
        items: (pageSizes ?? []).map((n) => ({
          label: String(n),
          value: String(n),
        })),
      }),
    [pageSizes],
  );
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-muted-foreground text-sm">
      <span aria-live="polite" data-slot="data-table-summary">
        {selectable
          ? `${table.getSelectedRowModel().rows.length} of ${total} selected`
          : total === 0
            ? "0 rows"
            : `${start + 1}–${start + shown} of ${total}`}
      </span>
      <div className="flex items-center gap-4">
        {pageSizes && pageSizes.length > 0 && (
          <div className="flex items-center gap-2">
            <span id="data-table-page-size">{labels.pageSize}</span>
            <Select
              collection={sizes}
              onValueChange={(d) => table.setPageSize(Number(d.value[0]))}
              value={[String(pageSize)]}
            >
              <SelectTrigger
                aria-labelledby="data-table-page-size"
                className="min-w-20"
                size="sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizes.items.map((item) => (
                  <SelectItem item={item} key={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        {table.getPageCount() > 1 && (
          <Pagination
            className="w-auto"
            count={total}
            onPageChange={({ page }) => table.setPageIndex(page - 1)}
            page={pageIndex + 1}
            pageSize={pageSize}
            siblingCount={1}
          />
        )}
      </div>
    </div>
  );
}

/** A "Columns" menu with a checkbox per hideable column. */
export function DataTableViewOptions<T extends RowData>({
  table,
  label = "Columns",
}: {
  table: DataTableInstance<T>;
  label?: string;
}) {
  const columns = table.getAllColumns().filter((c) => c.getCanHide());
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline">
          <Columns3Icon aria-hidden="true" />
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {columns.map((column) => (
            <DropdownMenuCheckboxItem
              checked={column.getIsVisible()}
              key={column.id}
              onCheckedChange={(checked) => column.toggleVisibility(checked)}
              value={column.id}
            >
              {column.columnDef.meta?.label ??
                (typeof column.columnDef.header === "string"
                  ? column.columnDef.header
                  : column.id)}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
