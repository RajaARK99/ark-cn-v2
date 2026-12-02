import { createFileRoute } from "@tanstack/react-router";
import {
  BellIcon,
  BookOpenIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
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

/** Bounded box so a full-height sidebar fits inside the docs page. */
function Frame({
  height = "h-[24rem]",
  children,
  defaultOpen,
  inset = false,
}: {
  height?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  inset?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border ${inset ? "bg-sidebar" : ""}`}
    >
      <SidebarProvider className={height} defaultOpen={defaultOpen}>
        {children}
      </SidebarProvider>
    </div>
  );
}

function Page({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <SidebarInset>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
        <SidebarTrigger />
        <span className="font-medium text-sm">{title}</span>
      </header>
      <div className="p-4 text-muted-foreground text-sm">
        {children ?? "Page content. Press Ctrl/Cmd+B to toggle the sidebar."}
      </div>
    </SidebarInset>
  );
}

function Logo({ children = "AC" }: { children?: string }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground text-xs">
      {children}
    </span>
  );
}

/** A plain row that marks itself active when clicked. */
function useActive(initial: string) {
  const [active, setActive] = useState(initial);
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
  return { active, row, setActive };
}

type SidebarProps = Omit<React.ComponentProps<typeof Sidebar>, "children"> & {
  rail?: boolean;
};

/** The standard demo sidebar: brand, two groups with sub-menu, footer. */
function DemoSidebar({ rail, ...props }: SidebarProps) {
  const { active, row, setActive } = useActive("Home");
  return (
    <Sidebar label="Workspace" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Logo />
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
      {rail && <SidebarRail />}
    </Sidebar>
  );
}

/** Sections that fold open, each with sub-links. */
function CollapsibleSidebar() {
  const [active, setActive] = useState("Introduction");
  const sections = [
    {
      icon: <BookOpenIcon aria-hidden="true" />,
      items: ["Introduction", "Installation", "Theming"],
      title: "Getting started",
    },
    {
      icon: <FolderIcon aria-hidden="true" />,
      items: ["Button", "Dialog", "Sidebar", "Tabs"],
      title: "Components",
    },
    {
      icon: <SettingsIcon aria-hidden="true" />,
      items: ["General", "Team", "Billing"],
      title: "Settings",
    },
  ];
  return (
    <Sidebar label="Docs">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Logo>DX</Logo>
              <span className="flex-1">Documentation</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Browse</SidebarGroupLabel>
          <SidebarMenu>
            {sections.map((section, index) => (
              <Collapsible
                defaultOpen={index === 0}
                key={section.title}
                lazyMount={false}
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={section.title}>
                      {section.icon}
                      <span className="flex-1">{section.title}</span>
                      <ChevronRightIcon
                        aria-hidden="true"
                        className="transition-transform group-data-[collapsible=icon]/sidebar:hidden in-aria-expanded:rotate-90 rtl:in-aria-expanded:-rotate-90 rtl:-scale-x-100"
                      />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {section.items.map((item) => (
                        <SidebarMenuSubItem key={item}>
                          <SidebarMenuSubButton
                            href="#sidebar-demo"
                            isActive={active === item}
                            onClick={() => setActive(item)}
                          >
                            <span>{item}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

/** Team switcher in the header, account menu in the footer. */
function AccountSidebar() {
  const [team, setTeam] = useState("Acme Inc");
  const { row } = useActive("Home");
  return (
    <Sidebar label="Account">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu
              onSelect={({ value }) => value !== "add" && setTeam(value)}
            >
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg">
                  <Logo>{team.slice(0, 2).toUpperCase()}</Logo>
                  <span className="flex min-w-0 flex-1 flex-col text-start leading-tight">
                    <span className="truncate font-medium">{team}</span>
                    <span className="truncate text-sidebar-foreground/70 text-xs">
                      Enterprise
                    </span>
                  </span>
                  <ChevronsUpDownIcon aria-hidden="true" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Teams</DropdownMenuLabel>
                {["Acme Inc", "Globex", "Initech"].map((name) => (
                  <DropdownMenuItem key={name} value={name}>
                    {name}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem value="add">
                  <PlusIcon aria-hidden="true" />
                  Add team
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarMenu>
            {row("Home", <HomeIcon aria-hidden="true" />)}
            {row("Inbox", <InboxIcon aria-hidden="true" />, "5")}
            {row("Team", <UsersIcon aria-hidden="true" />)}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg">
                  <Avatar aria-label="Ada Lovelace" shape="square">
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col text-start leading-tight">
                    <span className="truncate font-medium">Ada Lovelace</span>
                    <span className="truncate text-sidebar-foreground/70 text-xs">
                      ada@acme.dev
                    </span>
                  </span>
                  <ChevronsUpDownIcon aria-hidden="true" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem value="profile">
                  <UserIcon aria-hidden="true" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem value="settings">
                  <SettingsIcon aria-hidden="true" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem value="logout" variant="destructive">
                  <LogOutIcon aria-hidden="true" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

/** Search field, row actions that appear on hover, and a loading state. */
function SearchSidebar() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const files = ["Roadmap", "Budget 2026", "Hiring plan", "Meeting notes"];
  const shown = files.filter((f) =>
    f.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Sidebar collapsible="none" label="Files">
      <SidebarHeader>
        <SidebarInput
          aria-label="Filter files"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter files…"
          type="search"
          value={query}
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Documents</SidebarGroupLabel>
          <SidebarMenu>
            {loading
              ? ["a", "b", "c"].map((k) => (
                  <SidebarMenuItem key={k}>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                ))
              : shown.map((name) => (
                  <SidebarMenuItem key={name}>
                    <SidebarMenuButton>
                      <FolderIcon aria-hidden="true" />
                      <span>{name}</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction
                      aria-label={`More for ${name}`}
                      showOnHover
                    >
                      <MoreHorizontalIcon aria-hidden="true" />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                ))}
            {!loading && shown.length === 0 && (
              <li className="px-2 py-1.5 text-sidebar-foreground/70 text-sm">
                No files match.
              </li>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => setLoading(false), 1500);
          }}
          size="sm"
          variant="outline"
        >
          Simulate loading
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

/** Reads and drives the sidebar from outside. */
function ControlPanel() {
  const { open, setOpen, toggle } = useSidebar();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm">
        State: <strong>{open ? "open" : "closed"}</strong>
      </span>
      <Button onClick={() => setOpen(true)} size="sm" variant="outline">
        Open
      </Button>
      <Button onClick={() => setOpen(false)} size="sm" variant="outline">
        Close
      </Button>
      <Button onClick={toggle} size="sm" variant="outline">
        Toggle
      </Button>
    </div>
  );
}

function AppLayout() {
  return (
    <Frame height="h-[32rem]" inset>
      <DemoSidebar variant="inset" />
      <SidebarInset>
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#sidebar-demo">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Design system</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="grid gap-3 p-4 sm:grid-cols-3">
          {["Revenue", "Active users", "Conversion"].map((title) => (
            <Card key={title}>
              <CardHeader>
                <CardDescription>{title}</CardDescription>
                <CardTitle>
                  {title === "Revenue"
                    ? "$45,231"
                    : title === "Active users"
                      ? "2,350"
                      : "12.5%"}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
          <div className="h-40 rounded-lg bg-muted/50 sm:col-span-3" />
        </div>
      </SidebarInset>
    </Frame>
  );
}

function SidebarDocs() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10" id="sidebar-demo">
      <h1 className="text-3xl font-semibold">Sidebar</h1>
      <p className="mt-2 text-muted-foreground">
        App navigation panel: collapses to an icon rail or off-screen, comes in
        three visual variants, becomes a sheet on small screens, and follows
        RTL. Press Ctrl/Cmd+B to toggle (on this page it toggles every demo at
        once).
      </p>

      <Example
        id="sidebar-icon"
        note={
          'collapsible="icon" (default): the trigger shrinks it to icons with tooltips. Click the thin rail on the edge to toggle too.'
        }
        title="Collapse to icons"
      >
        <Frame height="h-[30rem]">
          <DemoSidebar rail />
          <Page title="Icon rail" />
        </Frame>
      </Example>

      <Example
        id="sidebar-collapsed"
        note="defaultOpen={false} starts as a rail."
        title="Starts collapsed"
      >
        <Frame defaultOpen={false} height="h-[28rem]">
          <DemoSidebar />
          <Page title="Starts collapsed" />
        </Frame>
      </Example>

      <Example
        id="sidebar-variant-sidebar"
        note={'variant="sidebar" (default): flush panel with a border.'}
        title="Variant: sidebar"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar variant="sidebar" />
          <Page title="sidebar" />
        </Frame>
      </Example>

      <Example
        id="sidebar-variant-floating"
        note={
          'variant="floating": a rounded, shadowed card with a gap around it.'
        }
        title="Variant: floating"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar variant="floating" />
          <Page title="floating" />
        </Frame>
      </Example>

      <Example
        id="sidebar-variant-inset"
        note={
          'variant="inset": the page floats as a rounded card next to the panel.'
        }
        title="Variant: inset"
      >
        <Frame height="h-[28rem]" inset>
          <DemoSidebar variant="inset" />
          <Page title="inset" />
        </Frame>
      </Example>

      <Example
        id="sidebar-offcanvas"
        note={'collapsible="offcanvas": hides completely.'}
        title="Off-canvas"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar collapsible="offcanvas" />
          <Page title="Off-canvas" />
        </Frame>
      </Example>

      <Example
        id="sidebar-end"
        note={'side="end" puts it on the end edge (the left in RTL).'}
        title="End side"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar side="end" />
          <Page title="Sidebar on the end" />
        </Frame>
      </Example>

      <Example
        id="sidebar-fixed"
        note={'collapsible="none": always open on desktop; no trigger needed.'}
        title="Always open"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar collapsible="none" />
          <SidebarInset>
            <div className="p-4 text-muted-foreground text-sm">
              Content next to a fixed sidebar.
            </div>
          </SidebarInset>
        </Frame>
      </Example>

      <Example
        id="sidebar-collapsible-groups"
        note="Sections fold open with Collapsible; sub-links nest under each."
        title="Collapsible sections"
      >
        <Frame height="h-[26rem]">
          <CollapsibleSidebar />
          <Page title="Docs" />
        </Frame>
      </Example>

      <Example
        id="sidebar-account"
        note="A team switcher in the header and an account menu in the footer, both DropdownMenus."
        title="Team switcher and account menu"
      >
        <Frame height="h-[26rem]">
          <AccountSidebar />
          <Page title="Account" />
        </Frame>
      </Example>

      <Example
        id="sidebar-search"
        note="SidebarInput, SidebarMenuAction (shown on hover) and SidebarMenuSkeleton for loading."
        title="Search, row actions and loading"
      >
        <Frame height="h-[24rem]">
          <SearchSidebar />
          <Page title="Files" />
        </Frame>
      </Example>

      <Example
        id="sidebar-controlled"
        note="useSidebar() exposes open, setOpen and toggle; or control it with open / onOpenChange on the provider."
        title="Controlled from outside"
      >
        <Frame height="h-[28rem]">
          <DemoSidebar />
          <SidebarInset>
            <div className="p-4">
              <ControlPanel />
            </div>
          </SidebarInset>
        </Frame>
      </Example>

      <Example
        id="sidebar-app-layout"
        note="A full application layout: inset sidebar, header with breadcrumb and a card grid."
        title="Application layout"
      >
        <AppLayout />
      </Example>
    </main>
  );
}
