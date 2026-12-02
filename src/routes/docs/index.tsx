import { createFileRoute, Link } from "@tanstack/react-router";
import { docGroups, sectionsOf } from "@/components/docs/nav";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/docs/")({
  component: DocsHome,
});

function DocsHome() {
  const total = docGroups
    .flatMap((g) => g.pages)
    .reduce((n, p) => n + sectionsOf(p.slug).length, 0);
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Documentation</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Every component with live examples: {total} examples across{" "}
        {docGroups.flatMap((g) => g.pages).length} pages. Press{" "}
        <kbd className="rounded border bg-muted px-1.5 font-mono text-xs">
          Ctrl K
        </kbd>{" "}
        to search them all. Use the theme and direction switches in the header
        to check light, dark and right-to-left.
      </p>
      {docGroups.map((group) => (
        <section className="mt-10" key={group.title}>
          <h2 className="font-medium text-lg">{group.title}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.pages.map((page) => (
              <Link
                className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                key={page.slug}
                to={`/docs/${page.slug}` as string}
              >
                <Card className="h-full transition-colors hover:bg-accent/40">
                  <CardHeader>
                    <CardTitle>{page.title}</CardTitle>
                    <CardDescription>{page.description}</CardDescription>
                    <p className="pt-1 text-muted-foreground text-xs">
                      {sectionsOf(page.slug).length} examples
                    </p>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
