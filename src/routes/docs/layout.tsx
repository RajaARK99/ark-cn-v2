import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Container,
  Grid,
  GridItem,
  HStack,
  Section,
  Spacer,
  Stack,
  VStack,
} from "@/components/ui/layout";

export const Route = createFileRoute("/docs/layout")({
  component: LayoutDocs,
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

/** A visible box so spacing is easy to see. */
function Box({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-10 items-center justify-center rounded-md border border-dashed bg-muted/50 px-3 text-muted-foreground text-sm ${className}`}
    >
      {children}
    </div>
  );
}

function LayoutDocs() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Layout</h1>
      <p className="mt-2 text-muted-foreground">
        Container, Stack (HStack, VStack), Grid, Spacer and Section: small
        building blocks for page structure.
      </p>

      <Example
        id="stack"
        note="A column with a 16px gap by default. gap is in 4px steps: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12."
        title="Stack"
      >
        <Stack className="max-w-sm">
          <Box>One</Box>
          <Box>Two</Box>
          <Box>Three</Box>
        </Stack>
      </Example>

      <Example id="stack-gaps" title="Stack gaps">
        <div className="flex flex-wrap gap-8">
          {([1, 3, 6] as const).map((gap) => (
            <Stack gap={gap} key={gap}>
              <Box className="w-28">gap={gap}</Box>
              <Box className="w-28">gap={gap}</Box>
            </Stack>
          ))}
        </div>
      </Example>

      <Example
        id="hstack"
        note="HStack is a row with centred items."
        title="HStack"
      >
        <HStack gap={3}>
          <Badge>New</Badge>
          <span className="font-medium text-sm">Release 2.0</span>
          <Spacer />
          <Button size="sm" variant="outline">
            Details
          </Button>
        </HStack>
      </Example>

      <Example
        id="align-justify"
        note="align and justify, plus wrap for rows that overflow."
        title="Alignment"
      >
        <div className="flex flex-col gap-3">
          {(["start", "center", "between", "end"] as const).map((justify) => (
            <Stack
              className="rounded-md border p-2"
              direction="row"
              gap={2}
              justify={justify}
              key={justify}
            >
              <Box className="w-16">A</Box>
              <Box className="w-16">B</Box>
              <Box className="w-16">C</Box>
            </Stack>
          ))}
        </div>
      </Example>

      <Example
        id="responsive-stack"
        note="responsive: a column on phones, a row from the sm breakpoint."
        title="Responsive stack"
      >
        <Stack direction="row" responsive>
          <Box className="flex-1">Left</Box>
          <Box className="flex-1">Right</Box>
        </Stack>
      </Example>

      <Example
        id="grid"
        note="Columns per breakpoint: cols (mobile), sm, md, lg. Resize the window."
        title="Responsive grid"
      >
        <Grid cols={1} lg={4} sm={2}>
          {Array.from({ length: 8 }, (_, i) => (
            <Box className="h-16" key={`cell-${i + 1}`}>
              {i + 1}
            </Box>
          ))}
        </Grid>
      </Example>

      <Example
        id="grid-span"
        note="GridItem spans columns."
        title="Column spans"
      >
        <Grid cols={4}>
          <GridItem span={4}>
            <Box>Header (span 4)</Box>
          </GridItem>
          <GridItem span={1}>
            <Box className="h-24">Side</Box>
          </GridItem>
          <GridItem span={3}>
            <Box className="h-24">Content (span 3)</Box>
          </GridItem>
          <GridItem span="full">
            <Box>Footer (full)</Box>
          </GridItem>
        </Grid>
      </Example>

      <Example
        id="dashboard"
        note="Stack, Grid and Card together."
        title="Dashboard layout"
      >
        <VStack gap={6}>
          <HStack>
            <h3 className="font-semibold text-xl">Overview</h3>
            <Spacer />
            <Button size="sm">Export</Button>
          </HStack>
          <Grid cols={1} gap={4} sm={3}>
            {[
              ["Revenue", "$45,231"],
              ["Users", "2,350"],
              ["Orders", "12,234"],
            ].map(([label, value]) => (
              <Card key={label}>
                <CardHeader>
                  <CardDescription>{label}</CardDescription>
                  <CardTitle>{value}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </Grid>
        </VStack>
      </Example>

      <Example
        id="container"
        note="Container centres content with a max width and responsive padding. Sizes: xs, sm, md, lg (default), xl, full."
        title="Container"
      >
        <div className="flex flex-col gap-3 rounded-md border py-3">
          {(["sm", "md", "lg"] as const).map((size) => (
            <Container className="px-0" key={size} size={size}>
              <Box>size={size}</Box>
            </Container>
          ))}
        </div>
      </Example>

      <Example
        id="section"
        note="Section adds consistent vertical rhythm: sm, md, lg."
        title="Section"
      >
        <div className="rounded-md border">
          <Section className="bg-muted/40 text-center text-sm" size="sm">
            Section (sm)
          </Section>
        </div>
      </Example>
    </main>
  );
}
