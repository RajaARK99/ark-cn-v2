import { createFileRoute } from "@tanstack/react-router";
import { type RowSelectionState, useTable } from "@tanstack/react-table";
import { MoreHorizontalIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import {
  createDataTableColumns,
  DataTable,
  DataTablePagination,
  DataTableView,
  DataTableViewOptions,
  dataTableFeatures,
} from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Blockquote,
  H1,
  H2,
  H3,
  H4,
  InlineCode,
  Large,
  Lead,
  List,
  Muted,
  P,
  Prose,
  Small,
} from "@/components/ui/typography";

export const Route = createFileRoute("/docs/content")({
  component: ContentDocs,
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

interface Order {
  id: string;
  customer: string;
  email: string;
  status: "Paid" | "Pending" | "Refunded";
  total: number;
}

const statuses = ["Paid", "Pending", "Refunded"] as const;
const customers = [
  ["Ada Lovelace", "ada@acme.dev"],
  ["Grace Hopper", "grace@navy.mil"],
  ["Linus Torvalds", "linus@kernel.org"],
  ["Alan Turing", "alan@bletchley.uk"],
  ["Margaret Hamilton", "margaret@nasa.gov"],
  ["Dennis Ritchie", "dennis@bell-labs.com"],
  ["Barbara Liskov", "barbara@mit.edu"],
  ["Ken Thompson", "ken@bell-labs.com"],
  ["Radia Perlman", "radia@isoc.org"],
  ["Tim Berners-Lee", "tim@w3.org"],
  ["Hedy Lamarr", "hedy@film.com"],
  ["Donald Knuth", "don@stanford.edu"],
];
const orders: Order[] = customers.map(([customer, email], i) => ({
  customer: customer as string,
  email: email as string,
  id: `ORD-${1000 + i}`,
  status: statuses[i % 3] as Order["status"],
  total: 40 + ((i * 73) % 400),
}));

const statusVariant = {
  Paid: "success",
  Pending: "warning",
  Refunded: "info",
} as const;

const col = createDataTableColumns<Order>();

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const columns = col.columns([
  col.accessor("customer", {
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar aria-label={row.original.customer} size="sm">
          <AvatarFallback>{initials(row.original.customer)}</AvatarFallback>
        </Avatar>
        <span className="font-medium">{row.original.customer}</span>
      </div>
    ),
    header: "Customer",
  }),
  col.accessor("email", { header: "Email" }),
  col.accessor("id", { header: "Order" }),
  col.accessor("status", {
    cell: ({ getValue }) => (
      <Badge variant={statusVariant[getValue()]}>{getValue()}</Badge>
    ),
    header: "Status",
  }),
  col.accessor("total", {
    cell: ({ getValue }) => `$${getValue().toFixed(2)}`,
    header: "Total",
    meta: { align: "end" },
  }),
]);

/** Row actions column: a display column with a menu. */
const withActions = col.columns([
  ...columns,
  col.display({
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={`Actions for ${row.original.id}`}
            size="icon-sm"
            variant="ghost"
          >
            <MoreHorizontalIcon aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem value="view">View order</DropdownMenuItem>
          <DropdownMenuItem value="refund">Refund</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
    id: "actions",
  }),
]);

function OwnTable() {
  const table = useTable({
    columns,
    data: orders,
    features: dataTableFeatures,
    getRowId: (o) => o.id,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 4 },
      sorting: [{ desc: true, id: "total" }],
    },
  });
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground text-sm">
          Starts sorted by total, descending.
        </span>
        <DataTableViewOptions table={table} />
      </div>
      <DataTableView label="Orders (custom)" table={table} />
      <DataTablePagination table={table} />
    </div>
  );
}

function SelectableTable() {
  const [selection, setSelection] = useState<RowSelectionState>({});
  const count = Object.values(selection).filter(Boolean).length;
  return (
    <DataTable
      columnToggle
      columns={withActions}
      data={orders}
      getRowId={(o) => o.id}
      label="Orders"
      onRowSelectionChange={setSelection}
      pageSize={5}
      pageSizes={[5, 10, 20]}
      rowSelection={selection}
      searchable
      searchPlaceholder="Search orders…"
      selectable
      toolbar={
        <Button
          disabled={count === 0}
          onClick={() => setSelection({})}
          size="sm"
          variant="outline"
        >
          Clear selection ({count})
        </Button>
      }
    />
  );
}

const usage = `import { createDataTableColumns, DataTable } from "@/components/ui/data-table";

const col = createDataTableColumns<Order>();
const columns = col.columns([
  col.accessor("customer", { header: "Customer" }),
  col.accessor("total", {
    header: "Total",
    cell: ({ getValue }) => \`$\${getValue()}\`,
    meta: { align: "end" },
  }),
]);

<DataTable
  label="Orders"
  data={orders}
  columns={columns}
  getRowId={(o) => o.id}
  searchable
  selectable
  columnToggle
  pageSize={5}
  pageSizes={[5, 10, 20]}
/>`;

function ContentDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Content</h1>
      <p className="mt-2 text-muted-foreground">
        Data table, code block and typography.
      </p>

      <h2 className="mt-12 border-b pb-2 text-2xl font-semibold">Data table</h2>

      <Example
        id="dt-basic"
        note="Click a header to sort (ascending, descending, off). Page with the arrows."
        title="Sorting and paging"
      >
        <DataTable
          columns={columns}
          data={orders}
          getRowId={(o) => o.id}
          label="Orders"
          pageSize={5}
        />
      </Example>

      <Example
        id="dt-full"
        note="Search, row selection (the header checkbox selects the page), page size and a toolbar action."
        title="Search, selection and page size"
      >
        <SelectableTable />
      </Example>

      <Example
        id="dt-empty"
        note="emptyMessage shows when the search matches nothing; try typing zzz."
        title="Empty state"
      >
        <DataTable
          columns={columns}
          data={orders}
          emptyMessage="No orders match your search."
          getRowId={(o) => o.id}
          label="Orders (search)"
          pageSize={5}
          searchable
        />
      </Example>

      <Example id="dt-none" note="With no data at all." title="No rows">
        <DataTable
          columns={columns}
          data={[]}
          emptyMessage="Nothing here yet."
          getRowId={(o: Order) => o.id}
          label="Empty orders"
        />
      </Example>

      <Example
        id="dt-custom"
        note="Own the TanStack table with useTable({ features: dataTableFeatures }) and render it with DataTableView, DataTablePagination and DataTableViewOptions. Here it starts sorted."
        title="Custom table instance"
      >
        <OwnTable />
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Code block</h2>

      <Example
        id="cb-basic"
        note="Title, language tag and a copy button."
        title="Basic"
      >
        <CodeBlock code={usage} language="tsx" title="orders.tsx" />
      </Example>

      <Example
        id="cb-lines"
        note="showLineNumbers; numbers are not copied or read out."
        title="Line numbers"
      >
        <CodeBlock
          code={`bun add @ark-ui/react\nbun run dev\nbun run build`}
          language="sh"
          showLineNumbers
          title="Terminal"
        />
      </Example>

      <Example
        id="cb-wrap"
        note="wrap wraps long lines instead of scrolling."
        title="Wrapped lines"
      >
        <CodeBlock
          code="const veryLongLine = 'this line is long enough that it would normally scroll sideways but here it wraps instead of scrolling';"
          wrap
        />
      </Example>

      <h2 className="mt-16 border-b pb-2 text-2xl font-semibold">Typography</h2>

      <Example id="ty-scale" title="Type scale">
        <div className="flex flex-col gap-3">
          <H1>Heading 1</H1>
          <H2>Heading 2</H2>
          <H3>Heading 3</H3>
          <H4>Heading 4</H4>
          <Lead>Lead: a larger introductory paragraph.</Lead>
          <Large>Large text</Large>
          <P>
            Body paragraph with <InlineCode>inline code</InlineCode> and enough
            text to show the line height and the comfortable reading width of
            the paragraph style.
          </P>
          <Small>Small print</Small>
          <Muted>Muted helper text</Muted>
        </div>
      </Example>

      <Example id="ty-blocks" title="Blockquote and lists">
        <Blockquote>Good design is as little design as possible.</Blockquote>
        <List>
          <li>First bullet</li>
          <li>Second bullet</li>
          <li>Third bullet</li>
        </List>
        <List ordered>
          <li>Step one</li>
          <li>Step two</li>
          <li>Step three</li>
        </List>
      </Example>

      <Example
        id="ty-prose"
        note="Prose styles plain HTML, e.g. rendered Markdown."
        title="Prose"
      >
        <Prose>
          <h2>Getting started</h2>
          <p>
            Install the package, then <code>import</code> what you need. See the{" "}
            <a href="#ty-prose">docs</a> for more.
          </p>
          <ul>
            <li>Copy components</li>
            <li>Customise tokens</li>
          </ul>
          <blockquote>Own your components.</blockquote>
        </Prose>
      </Example>
    </main>
  );
}
