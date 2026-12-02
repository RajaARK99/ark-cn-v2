import { createFileRoute } from "@tanstack/react-router";
import {
  BellIcon,
  ChevronsUpDownIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const Route = createFileRoute("/docs/sidebar")({
  component: SidebarDocs,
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

function Frame({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden rounded-lg border">{children}</div>;
}

function DemoSidebar({
  collapsible,
  side,
}: {
  collapsible?: "icon" | "offcanvas" | "none";
  side?: "start" | "end";
}) {
  const [active, setActive] = useState("Home");
  const row = (name: string, icon: ReactNode, badge?: string) => (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active === name}
        onClick={() => setActive(name)}
        tooltip={name}
      >
        {icon}
        <span>{name}</span>
      </SidebarMenuButton>
      {badge && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}
    </SidebarMenuItem>
  );
  return (
    <Sidebar collapsible={collapsible} label="Workspace" side={side}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground text-xs">
                AC
              </span>
              <span className="flex-1">Acme Inc</span>
              <ChevronsUpDownIcon aria-hidden="true" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {row("Home", <HomeIcon aria-hidden="true" />)}
            {row("Inbox", <InboxIcon aria-hidden="true" />, "12")}
            {row("Search", <SearchIcon aria-hidden="true" />)}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Projects">
                <FolderIcon aria-hidden="true" />
                <span>Projects</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                {["Design system", "Marketing site", "Mobile app"].map(
                  (name) => (
                    <SidebarMenuSubItem key={name}>
                      <SidebarMenuSubButton
                        href="#sidebar-demo"
                        isActive={active === name}
                        onClick={() => setActive(name)}
                      >
                        <span>{name}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ),
                )}
              </SidebarMenuSub>
            </SidebarMenuItem>
            {row("Team", <UsersIcon aria-hidden="true" />)}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          {row("Notifications", <BellIcon aria-hidden="true" />, "3")}
          {row("Settings", <SettingsIcon aria-hidden="true" />)}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ title }: { title: string }) {
  return (
    <SidebarInset>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
        <SidebarTrigger />
        <span className="font-medium text-sm">{title}</span>
      </header>
      <div className="p-4 text-muted-foreground text-sm">
        Page content. Press Ctrl/Cmd+B to toggle the sidebar.
      </div>
    </SidebarInset>
  );
}

function SidebarDocs() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10" id="sidebar-demo">
      <h1 className="text-3xl font-semibold">Sidebar</h1>
      <p className="mt-2 text-muted-foreground">
        App navigation panel: collapses to an icon rail or off-screen, becomes a
        sheet on small screens, and follows RTL.
      </p>

      <Example
        id="sidebar-icon"
        note="collapsible=&quot;icon&quot; (default): the trigger shrinks it to icons with tooltips."
        title="Collapse to icons"
      >
        <Frame>
          <SidebarProvider className="h-[30rem]">
            <DemoSidebar />
            <Page title="Icon rail" />
          </SidebarProvider>
        </Frame>
      </Example>

      <Example
        id="sidebar-offcanvas"
        note="collapsible=&quot;offcanvas&quot;: hides completely."
        title="Off-canvas"
      >
        <Frame>
          <SidebarProvider className="h-[22rem]">
            <DemoSidebar collapsible="offcanvas" />
            <Page title="Off-canvas" />
          </SidebarProvider>
        </Frame>
      </Example>

      <Example
        id="sidebar-end"
        note="side=&quot;end&quot; puts it on the end edge (the left in RTL)."
        title="End side"
      >
        <Frame>
          <SidebarProvider className="h-[22rem]">
            <DemoSidebar side="end" />
            <Page title="Sidebar on the end" />
          </SidebarProvider>
        </Frame>
      </Example>

      <Example
        id="sidebar-fixed"
        note="collapsible=&quot;none&quot;: always open on desktop."
        title="Always open"
      >
        <Frame>
          <SidebarProvider className="h-[22rem]">
            <DemoSidebar collapsible="none" />
            <SidebarInset>
              <div className="p-4 text-muted-foreground text-sm">
                No trigger needed.
              </div>
            </SidebarInset>
          </SidebarProvider>
        </Frame>
      </Example>
    </main>
  );
}
