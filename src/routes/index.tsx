import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mirrorInRtl } from "@/lib/direction";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="container py-16">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">
        ark-cn
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        A locally owned component library built on Ark UI, Tailwind CSS v4 and
        TanStack Start, styled after coss UI. Light, dark and system themes and
        LTR/RTL are built in.
      </p>
      <div className="mt-6">
        <Button asChild>
          <Link to="/docs/button">
            Button docs
            <ArrowRightIcon aria-hidden="true" className={mirrorInRtl} />
          </Link>
        </Button>
      </div>
    </main>
  );
}
