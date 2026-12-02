import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DocsSearchProvider } from "@/components/docs/search";
import { SiteHeader } from "@/components/layout/site-header";
import { PreferencesProvider } from "@/components/shared/preferences-provider";
import { Toaster } from "@/components/ui/toast";
import { preferencesScript } from "@/lib/preferences";
import appCss from "@/styles/globals.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ark-cn: Ark UI component library" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist+Mono&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: RootComponent,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html dir="ltr" lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
        <HeadContent />
      </head>
      <body>
        <div className="isolate">{children}</div>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <RootDocument>
      <PreferencesProvider>
        <DocsSearchProvider>
          <SiteHeader />
          <Outlet />
          <Toaster />
        </DocsSearchProvider>
      </PreferencesProvider>
    </RootDocument>
  );
}
