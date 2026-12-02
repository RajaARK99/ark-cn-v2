import { Link, useRouterState } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";
import type { ReactNode } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { docGroups, sectionsOf } from "./nav";
import { useDocsSearch } from "./search";

/** Closes the mobile sheet after a link is followed. */
function useCloseOnNavigate() {
  const { isMobile, setMobileOpen } = useSidebar();
  return () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };
}

function DocsNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const close = useCloseOnNavigate();
  return (
    <SidebarContent className="gap-0 pb-6">
      {docGroups.map((group) => (
        <SidebarGroup key={group.title}>
          <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
          <SidebarMenu>
            {group.pages.map((page) => {
              const href = `/docs/${page.slug}`;
              const active = pathname === href;
              const sections = sectionsOf(page.slug);
              return (
                <SidebarMenuItem key={page.slug}>
                  <SidebarMenuButton asChild isActive={active}>
                    <Link onClick={close} to={href as string}>
                      <span>{page.title}</span>
                    </Link>
                  </SidebarMenuButton>
                  {active && sections.length > 0 && (
                    <SidebarMenuSub className="max-h-72 overflow-y-auto">
                      {sections.map((s) => (
                        <SidebarMenuSubItem key={s.id}>
                          <SidebarMenuSubButton
                            href={`#${s.id}`}
                            onClick={close}
                          >
                            <span className="truncate">{s.title}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </SidebarContent>
  );
}

/** Small bar shown below the header on phones: opens the nav sheet and the search. */
function MobileBar() {
  const { setOpen } = useDocsSearch();
  return (
    <div className="sticky top-14 z-20 flex h-11 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur md:hidden">
      <SidebarTrigger aria-label="Open navigation" />
      <span className="flex-1 text-muted-foreground text-sm">Docs</span>
      <button
        aria-label="Search docs"
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setOpen(true)}
        type="button"
      >
        <SearchIcon aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

/**
 * The docs layout: a sidebar of every page (a sheet on phones) beside the page content.
 * The page scrolls with the window so in-page tables of contents and anchors work.
 */
export function DocsShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider
      className="h-auto min-h-[calc(100svh-3.5rem)] items-start bg-background"
      defaultOpen
    >
      <Sidebar
        className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-64 md:flex"
        collapsible="none"
        label="Documentation"
      >
        <DocsNav />
      </Sidebar>
      {/* On phones the same nav opens as a sheet (Sidebar renders it when isMobile). */}
      <MobileSheet />
      <SidebarInset className="min-h-[calc(100svh-3.5rem)] min-w-0 flex-1 overflow-visible overflow-x-clip">
        <MobileBar />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

function MobileSheet() {
  const { isMobile } = useSidebar();
  if (!isMobile) {
    return null;
  }
  return (
    <Sidebar collapsible="offcanvas" label="Documentation">
      <DocsNav />
    </Sidebar>
  );
}
