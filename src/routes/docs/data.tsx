import { createFileRoute } from "@tanstack/react-router";
import {
  DollarSignIcon,
  PackageCheckIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react";
import { useState } from "react";
import { Example } from "@/components/docs/example";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "@/components/ui/description-list";
import { Stat } from "@/components/ui/stat";
import {
  type SortDirection,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tag } from "@/components/ui/tag";
import { Timeline, TimelineItem } from "@/components/ui/timeline";

export const Route = createFileRoute("/docs/data")({
  component: DataDocs,
});

const invoices = [
  { amount: 250, id: "INV-001", method: "Card", status: "Paid" },
  { amount: 150, id: "INV-002", method: "PayPal", status: "Pending" },
  { amount: 350, id: "INV-003", method: "Bank transfer", status: "Unpaid" },
  { amount: 450, id: "INV-004", method: "Card", status: "Paid" },
];

function SortableTable() {
  const [sort, setSort] = useState<{
    key: "id" | "amount";
    dir: SortDirection;
  }>({ dir: "ascending", key: "id" });
  const rows = [...invoices].sort((a, b) => {
    const r =
      sort.key === "amount" ? a.amount - b.amount : a.id.localeCompare(b.id);
    return sort.dir === "ascending" ? r : -r;
  });
  const toggle = (key: "id" | "amount") =>
    setSort((s) => ({
      dir: s.key === key && s.dir === "ascending" ? "descending" : "ascending",
      key,
    }));
  return (
    <Table aria-label="Sortable invoices">
      <TableHeader>
        <TableRow>
          <TableHead
            onSort={() => toggle("id")}
            sort={sort.key === "id" ? sort.dir : undefined}
          >
            Invoice
          </TableHead>
          <TableHead>Method</TableHead>
          <TableHead
            className="text-end"
            onSort={() => toggle("amount")}
            sort={sort.key === "amount" ? sort.dir : undefined}
          >
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-medium">{row.id}</TableCell>
            <TableCell>{row.method}</TableCell>
            <TableCell className="text-end tabular-nums">
              ${row.amount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function RemovableTags() {
  const [tags, setTags] = useState(["Design", "Engineering", "Marketing"]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <Tag
          key={tag}
          onRemove={() => setTags((t) => t.filter((x) => x !== tag))}
        >
          {tag}
        </Tag>
      ))}
      {tags.length === 0 && (
        <span className="text-muted-foreground text-sm">All removed.</span>
      )}
    </div>
  );
}

function DataDocs() {
  const [selected, setSelected] = useState<string | null>("INV-002");
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Data display</h1>
      <p className="mt-2 text-muted-foreground">
        Avatar, Table, Tag, Stat, Description list and Timeline.
      </p>

      <Example
        id="avatar"
        note="Image with an initials fallback, five sizes, two shapes."
        title="Avatar"
      >
        <div className="flex flex-wrap items-center gap-3">
          {(["xs", "sm", "default", "lg", "xl", "2xl"] as const).map((size) => (
            <Avatar aria-label={`Ada ${size}`} key={size} size={size}>
              <AvatarImage src="/does-not-exist.png" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          ))}
          <Avatar aria-label="Square" shape="square" size="lg">
            <AvatarFallback>SQ</AvatarFallback>
          </Avatar>
        </div>
      </Example>

      <Example
        id="avatar-group"
        note="Overlapping stack; max + total add a +N tail."
        title="Avatar group"
      >
        <div className="flex flex-wrap items-center gap-8">
          <AvatarGroup aria-label="Team">
            {["AL", "GH", "KJ", "MC"].map((i) => (
              <Avatar aria-label={i} key={i}>
                <AvatarFallback>{i}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <AvatarGroup aria-label="Reviewers" max={3} total={12}>
            {["AL", "GH", "KJ", "MC", "ZZ"].map((i) => (
              <Avatar aria-label={i} key={i}>
                <AvatarFallback>{i}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        </div>
      </Example>

      <Example
        id="table"
        note="Semantic table that scrolls sideways on narrow screens."
        title="Table"
      >
        <Table>
          <TableCaption>Recent invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((row) => (
              <TableRow
                data-state={selected === row.id ? "selected" : undefined}
                key={row.id}
                onClick={() => setSelected(row.id)}
              >
                <TableCell className="font-medium">{row.id}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      row.status === "Paid"
                        ? "success"
                        : row.status === "Pending"
                          ? "warning"
                          : "error"
                    }
                  >
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell>{row.method}</TableCell>
                <TableCell className="text-end tabular-nums">
                  ${row.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-end tabular-nums">$1,200</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Example>

      <Example
        id="table-sortable"
        note="The plain Table primitive with hand-written sorting: pass onSort and sort to a TableHead (announced with aria-sort). For real data use DataTable, which runs on TanStack Table."
        title="Sortable table"
      >
        <SortableTable />
      </Example>

      <Example
        id="tag"
        note="Remove one and it is gone. Variants: default, outline, primary."
        title="Tag"
      >
        <div className="flex flex-col gap-3">
          <RemovableTags />
          <div className="flex flex-wrap gap-2">
            <Tag>Default</Tag>
            <Tag variant="outline">Outline</Tag>
            <Tag variant="primary">Primary</Tag>
          </div>
        </div>
      </Example>

      <Example
        id="stat"
        note="A metric with a trend arrow; the sign picks colour and direction."
        title="Stat"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat
            icon={<DollarSignIcon aria-hidden="true" />}
            label="Revenue"
            trend={12.5}
            trendLabel="vs last month"
            value="$45,231"
          />
          <Stat
            icon={<UsersIcon aria-hidden="true" />}
            label="Subscribers"
            trend={-3}
            trendLabel="vs last month"
            value="2,350"
          />
          <Stat description="Last 30 days" label="Open tickets" value="128" />
        </div>
      </Example>

      <Example
        id="description-list"
        note="Horizontal on wide screens, or always stacked."
        title="Description list"
      >
        <div className="grid gap-8 sm:grid-cols-2">
          <DescriptionList>
            <DescriptionTerm>Full name</DescriptionTerm>
            <DescriptionDetails>Ada Lovelace</DescriptionDetails>
            <DescriptionTerm>Plan</DescriptionTerm>
            <DescriptionDetails>Enterprise</DescriptionDetails>
            <DescriptionTerm>Email</DescriptionTerm>
            <DescriptionDetails>ada@acme.dev</DescriptionDetails>
          </DescriptionList>
          <DescriptionList layout="stacked">
            <div>
              <DescriptionTerm>Address</DescriptionTerm>
              <DescriptionDetails>12 Analytical St, London</DescriptionDetails>
            </div>
            <div>
              <DescriptionTerm>Joined</DescriptionTerm>
              <DescriptionDetails>March 2024</DescriptionDetails>
            </div>
          </DescriptionList>
        </div>
      </Example>

      <Example
        id="timeline"
        note="Completed, current and upcoming events joined by a line."
        title="Timeline"
      >
        <Timeline className="max-w-md">
          <TimelineItem
            description="We received your order."
            time="Mon 9:00"
            title="Order placed"
          />
          <TimelineItem
            description="Packed at the warehouse."
            icon={<PackageCheckIcon aria-hidden="true" />}
            time="Mon 14:20"
            title="Packed"
          />
          <TimelineItem
            description="On its way to you."
            icon={<TruckIcon aria-hidden="true" />}
            status="current"
            time="Tue 8:05"
            title="Shipped"
          />
          <TimelineItem status="upcoming" title="Delivered" />
        </Timeline>
      </Example>

      <Example
        id="timeline-horizontal"
        note="orientation='horizontal' for a short sequence. It follows the reading direction in RTL."
        title="Timeline: horizontal"
      >
        <Timeline orientation="horizontal">
          <TimelineItem description="Details" title="Account" />
          <TimelineItem description="Pick a plan" title="Plan" />
          <TimelineItem
            description="Add a card"
            status="current"
            title="Payment"
          />
          <TimelineItem
            description="Review and confirm"
            status="upcoming"
            title="Done"
          />
        </Timeline>
      </Example>

      <Example
        id="timeline-error"
        note="status='error' marks a failed step."
        title="Timeline: failed step"
      >
        <Timeline className="max-w-md">
          <TimelineItem
            description="Commit 4f2a9c1 pushed to main."
            time="10:02"
            title="Pushed"
          />
          <TimelineItem
            description="Build finished in 41 s."
            time="10:03"
            title="Build"
          />
          <TimelineItem
            description="2 tests failed in checkout.test.ts."
            status="error"
            time="10:05"
            title="Tests"
          />
          <TimelineItem status="upcoming" title="Deploy" />
        </Timeline>
      </Example>

      <Example
        id="timeline-activity"
        note="Children render under the description: avatars, quotes, attachments or actions."
        title="Timeline: activity feed"
      >
        <Timeline className="max-w-lg">
          <TimelineItem
            description="Ada Lovelace opened this issue."
            icon={
              <Avatar className="size-6">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            }
            time="2 days ago"
            title="Issue opened"
          >
            <blockquote className="rounded-md border bg-muted/40 p-3 text-sm">
              The export button does nothing on Safari 17.
            </blockquote>
          </TimelineItem>
          <TimelineItem
            description="Grace Hopper added the labels."
            time="1 day ago"
            title="Labelled"
          >
            <div className="flex gap-1.5">
              <Tag>bug</Tag>
              <Tag>safari</Tag>
            </div>
          </TimelineItem>
          <TimelineItem
            description="Linked pull request #128."
            status="current"
            time="Today"
            title="Fix in review"
          />
        </Timeline>
      </Example>

      <Example
        id="timeline-icons"
        note="Any icon can be the marker. Mix statuses to show progress."
        title="Timeline: custom icons"
      >
        <Timeline className="max-w-md">
          <TimelineItem
            icon={<DollarSignIcon aria-hidden="true" />}
            time="Jan 3"
            title="Invoice sent"
          />
          <TimelineItem
            icon={<UsersIcon aria-hidden="true" />}
            time="Jan 9"
            title="Reviewed by finance"
          />
          <TimelineItem
            icon={<DollarSignIcon aria-hidden="true" />}
            status="current"
            time="Jan 15"
            title="Payment pending"
          />
          <TimelineItem
            icon={<PackageCheckIcon aria-hidden="true" />}
            status="upcoming"
            title="Closed"
          />
        </Timeline>
      </Example>

      <Example
        id="timeline-compact"
        note="No time, no description: a plain checklist-style history. Spacing comes from className."
        title="Timeline: compact"
      >
        <Timeline className="max-w-xs [&>li]:pb-3">
          <TimelineItem title="Draft created" />
          <TimelineItem title="Sent for approval" />
          <TimelineItem status="current" title="Waiting for legal" />
          <TimelineItem status="upcoming" title="Published" />
        </Timeline>
      </Example>
    </main>
  );
}
