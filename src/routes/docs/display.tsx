import { createFileRoute } from "@tanstack/react-router";
import { CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/card";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/docs/display")({
  component: DisplayDocs,
});

const badgeVariants = [
  "default",
  "secondary",
  "outline",
  "destructive",
  "error",
  "info",
  "success",
  "warning",
] as const;

function DisplayDocs() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Display</h1>
      <p className="mt-2 text-muted-foreground">
        Badge, Card, Separator, Kbd and Skeleton.
      </p>

      <section aria-labelledby="badge" className="mt-10">
        <h2 className="text-lg font-medium" id="badge">
          Badge
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {badgeVariants.map((v) => (
            <Badge key={v} variant={v}>
              {v}
            </Badge>
          ))}
          <Badge size="sm">sm</Badge>
          <Badge size="lg">lg</Badge>
          <Badge variant="outline">
            <CheckIcon aria-hidden="true" />
            Verified
          </Badge>
          <Button variant="outline">
            Messages
            <Badge className="-me-1" variant="outline">
              18
            </Badge>
          </Button>
        </div>
      </section>

      <section aria-labelledby="card" className="mt-10">
        <h2 className="text-lg font-medium" id="card">
          Card
        </h2>
        <Card className="mt-3 max-w-sm">
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>
              Deploy your new project in one click.
            </CardDescription>
            <CardAction>
              <Badge variant="success">Active</Badge>
            </CardAction>
          </CardHeader>
          <CardPanel>
            <p className="text-sm">Card content goes here.</p>
          </CardPanel>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button>Deploy</Button>
          </CardFooter>
        </Card>
      </section>

      <section aria-labelledby="separator" className="mt-10">
        <h2 className="text-lg font-medium" id="separator">
          Separator
        </h2>
        <div className="mt-3 max-w-sm">
          <p className="text-sm font-medium">ark-cn</p>
          <p className="text-sm text-muted-foreground">Component library.</p>
          <Separator className="my-4" />
          <div className="flex h-5 items-center gap-4 text-sm">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Source</span>
            <Separator orientation="vertical" />
            <span>Blog</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="kbd" className="mt-10">
        <h2 className="text-lg font-medium" id="kbd">
          Kbd
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Kbd>Esc</Kbd>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
      </section>

      <section aria-labelledby="skeleton" className="mt-10">
        <h2 className="text-lg font-medium" id="skeleton">
          Skeleton
        </h2>
        <div className="mt-3 flex max-w-sm items-center gap-4">
          <Skeleton className="size-12 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </section>
    </main>
  );
}
