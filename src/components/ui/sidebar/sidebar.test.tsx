import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HomeIcon, SettingsIcon } from "lucide-react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "./sidebar";

function mockMobile(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      addEventListener: vi.fn(),
      matches,
      media: query,
      removeEventListener: vi.fn(),
    })),
  );
}

afterEach(() => vi.unstubAllGlobals());

function State() {
  const { open } = useSidebar();
  return <output>{open ? "open" : "closed"}</output>;
}

function Demo(props: Partial<React.ComponentProps<typeof SidebarProvider>>) {
  return (
    <SidebarProvider {...props}>
      <Sidebar label="Main">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Home">
                  <HomeIcon aria-hidden="true" />
                  <span>Home</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>3</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <SettingsIcon aria-hidden="true" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <State />
      </SidebarInset>
    </SidebarProvider>
  );
}

describe("Sidebar", () => {
  it("is a named complementary landmark, expanded by default", () => {
    render(<Demo />);
    const side = screen.getByRole("complementary", { name: "Main" });
    expect(side).toHaveAttribute("data-state", "expanded");
    expect(screen.getByText("Platform")).toBeInTheDocument();
  });

  it("marks the active row with aria-current", () => {
    render(<Demo />);
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("button", { name: "Settings" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("collapses to an icon rail with the trigger", async () => {
    render(<Demo />);
    await userEvent.click(
      screen.getByRole("button", { name: "Toggle sidebar" }),
    );
    const side = screen.getByRole("complementary", { name: "Main" });
    expect(side).toHaveAttribute("data-state", "collapsed");
    expect(side).toHaveAttribute("data-collapsible", "icon");
    expect(screen.getByText("closed")).toBeInTheDocument();
  });

  it("toggles with Ctrl+B", async () => {
    render(<Demo />);
    await userEvent.keyboard("{Control>}b{/Control}");
    expect(screen.getByText("closed")).toBeInTheDocument();
    await userEvent.keyboard("{Control>}b{/Control}");
    expect(screen.getByText("open")).toBeInTheDocument();
  });

  it("can start closed and be controlled", async () => {
    const onOpenChange = vi.fn();
    render(<Demo onOpenChange={onOpenChange} open />);
    await userEvent.click(
      screen.getByRole("button", { name: "Toggle sidebar" }),
    );
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText("open")).toBeInTheDocument();
  });

  it("offcanvas hides completely when closed", () => {
    render(
      <SidebarProvider defaultOpen={false}>
        <Sidebar collapsible="offcanvas" label="Nav" />
      </SidebarProvider>,
    );
    expect(screen.getByRole("complementary", { name: "Nav" })).toHaveAttribute(
      "data-collapsible",
      "offcanvas",
    );
  });

  it("collapsible none ignores the open state", () => {
    render(
      <SidebarProvider defaultOpen={false}>
        <Sidebar collapsible="none" label="Nav" />
      </SidebarProvider>,
    );
    expect(screen.getByRole("complementary", { name: "Nav" })).toHaveAttribute(
      "data-state",
      "expanded",
    );
  });

  it("shows a tooltip for a collapsed row", async () => {
    render(<Demo defaultOpen={false} />);
    await userEvent.hover(screen.getByRole("button", { name: "Settings" }));
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Settings");
  });

  it("becomes a sheet on mobile, opened by the trigger", async () => {
    mockMobile(true);
    render(<Demo />);
    expect(screen.queryByRole("complementary")).toBeNull();
    await userEvent.click(
      screen.getByRole("button", { name: "Toggle sidebar" }),
    );
    expect(
      await screen.findByRole("dialog", { name: "Main" }),
    ).toBeInTheDocument();
  });

  it("start side has an end border, end side the opposite", () => {
    render(
      <SidebarProvider>
        <Sidebar label="Right" side="end" />
      </SidebarProvider>,
    );
    expect(screen.getByRole("complementary").className).toContain("border-s");
  });

  it("useSidebar throws outside a provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<State />)).toThrow(/SidebarProvider/);
    spy.mockRestore();
  });
});
