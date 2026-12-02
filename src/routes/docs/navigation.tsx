import { createFileRoute } from "@tanstack/react-router";
import {
  BellIcon,
  ChevronsUpDownIcon,
  CreditCardIcon,
  HomeIcon,
  LayersIcon,
  PaletteIcon,
  RocketIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTopLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Pagination } from "@/components/ui/pagination";
import {
  Stepper,
  StepperCompleted,
  StepperContent,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPrev,
  type StepperVariant,
} from "@/components/ui/stepper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/docs/navigation")({
  component: NavigationDocs,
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

function DemoTabs({
  variant,
  size,
  orientation,
}: {
  variant?: "default" | "underline";
  size?: "sm" | "default" | "lg";
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <Tabs defaultValue="account" orientation={orientation}>
      <TabsList size={size} variant={variant}>
        <TabsTrigger value="account">
          <UserIcon aria-hidden="true" />
          Account
        </TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent className="text-muted-foreground text-sm" value="account">
        Make changes to your account here.
      </TabsContent>
      <TabsContent className="text-muted-foreground text-sm" value="password">
        Change your password here.
      </TabsContent>
      <TabsContent className="text-muted-foreground text-sm" value="billing">
        Billing is unavailable.
      </TabsContent>
    </Tabs>
  );
}

const components = [
  { description: "Modal dialog.", title: "Dialog" },
  { description: "Slide-in panel.", title: "Sheet" },
  { description: "Floating panel.", title: "Popover" },
  { description: "Hover label.", title: "Tooltip" },
];

function StyledStepper({
  variant,
  orientation,
}: {
  variant: StepperVariant;
  orientation?: "horizontal" | "vertical";
}) {
  const vertical = orientation === "vertical";
  return (
    <Stepper
      count={4}
      defaultStep={1}
      orientation={orientation}
      variant={variant}
    >
      <StepperList>
        <StepperItem
          description="Your details"
          icon={<UserIcon aria-hidden="true" />}
          index={0}
          title="Account"
        />
        <StepperItem
          description="Choose a plan"
          icon={<CreditCardIcon aria-hidden="true" />}
          index={1}
          title="Plan"
        />
        <StepperItem
          description="Invite people"
          icon={<UsersIcon aria-hidden="true" />}
          index={2}
          title="Team"
        />
        <StepperItem
          description="Review"
          icon={<RocketIcon aria-hidden="true" />}
          index={3}
          title="Launch"
        />
      </StepperList>
      <div className={vertical ? "flex flex-col gap-3" : "contents"}>
        <StepperContent index={0}>Account form</StepperContent>
        <StepperContent index={1}>Pick a plan</StepperContent>
        <StepperContent index={2}>Invite your team</StepperContent>
        <StepperContent index={3}>Review and launch</StepperContent>
        <StepperCompleted>All steps complete.</StepperCompleted>
        <div className="flex gap-2">
          <StepperPrev size="sm">Back</StepperPrev>
          <StepperNext size="sm">Next</StepperNext>
        </div>
      </div>
    </Stepper>
  );
}

function NavigationDocs() {
  const [tab, setTab] = useState("one");
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(3);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Navigation</h1>
      <p className="mt-2 text-muted-foreground">
        Tabs, Accordion, Collapsible, Breadcrumb, Pagination, Stepper and
        Navigation menu.
      </p>

      <Example
        id="navigation-menu"
        title="Navigation menu"
        note="Hover or click a trigger; the panel resizes as you move between them."
      >
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="getting-started">
              <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-72 gap-1">
                  {[
                    {
                      icon: RocketIcon,
                      text: "Install and assemble",
                      title: "Quick start",
                    },
                    {
                      icon: PaletteIcon,
                      text: "Tokens and theming",
                      title: "Styling",
                    },
                    {
                      icon: LayersIcon,
                      text: "Compose the parts",
                      title: "Composition",
                    },
                  ].map(({ icon: Icon, text, title }) => (
                    <li key={title}>
                      <NavigationMenuLink
                        className="flex items-start gap-3 p-2"
                        href="#navigation-menu"
                      >
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        />
                        <span className="flex flex-col">
                          <span className="font-medium text-sm">{title}</span>
                          <span className="text-muted-foreground text-xs">
                            {text}
                          </span>
                        </span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="components">
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-96 grid-cols-2 gap-1">
                  {components.map((item) => (
                    <li key={item.title}>
                      <NavigationMenuLink
                        className="flex flex-col p-2"
                        href="#navigation-menu"
                      >
                        <span className="font-medium text-sm">
                          {item.title}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {item.description}
                        </span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="docs">
              <NavigationMenuTopLink href="#navigation-menu">
                <BellIcon aria-hidden="true" className="size-4" />
                Changelog
              </NavigationMenuTopLink>
            </NavigationMenuItem>
            <NavigationMenuItem value="settings">
              <NavigationMenuTopLink href="#navigation-menu">
                <SettingsIcon aria-hidden="true" className="size-4" />
                Settings
              </NavigationMenuTopLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Example>

      <Example
        id="tabs"
        title="Tabs"
        note="Arrow keys move between tabs; Home/End jump."
      >
        <DemoTabs />
      </Example>
      <Example id="tabs-underline" title="Tabs (underline)">
        <DemoTabs variant="underline" />
      </Example>
      <Example id="tabs-sizes" title="Tabs sizes">
        <div className="flex flex-col gap-4">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Tabs defaultValue="a" key={size}>
              <TabsList size={size}>
                <TabsTrigger value="a">Overview</TabsTrigger>
                <TabsTrigger value="b">Analytics</TabsTrigger>
                <TabsTrigger value="c">Reports</TabsTrigger>
              </TabsList>
            </Tabs>
          ))}
        </div>
      </Example>
      <Example id="tabs-vertical" title="Tabs (vertical)">
        <DemoTabs orientation="vertical" />
      </Example>

      <Example
        id="tabs-vertical-underline"
        title="Tabs (vertical, underline)"
        note="The line sits beside the active tab."
      >
        <DemoTabs orientation="vertical" variant="underline" />
      </Example>
      <Example
        id="tabs-controlled"
        title="Tabs (controlled)"
        note={`Active: ${tab}`}
      >
        <Tabs onValueChange={({ value }) => setTab(value)} value={tab}>
          <TabsList variant="underline">
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent className="text-sm" value="one">
            First panel
          </TabsContent>
          <TabsContent className="text-sm" value="two">
            Second panel
          </TabsContent>
        </Tabs>
      </Example>

      <Example id="accordion" title="Accordion" note="One open at a time.">
        <Accordion className="max-w-md" defaultValue={["item-1"]}>
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It follows the WAI-ARIA accordion pattern.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is it animated?</AccordionTrigger>
            <AccordionContent>
              Yes, with a height animation that respects reduced motion.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem disabled value="item-3">
            <AccordionTrigger>Disabled item</AccordionTrigger>
            <AccordionContent>Hidden.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Example>
      <Example id="accordion-multiple" title="Accordion (multiple)">
        <Accordion className="max-w-md" multiple>
          {["One", "Two", "Three"].map((name) => (
            <AccordionItem key={name} value={name}>
              <AccordionTrigger>Section {name}</AccordionTrigger>
              <AccordionContent>Content of section {name}.</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>

      <Example
        id="accordion-horizontal"
        title="Accordion (horizontal)"
        note="Items sit side by side; the open one grows sideways. Left/Right arrow keys move between them."
      >
        <Accordion
          className="h-64 max-w-3xl"
          defaultValue={["design"]}
          orientation="horizontal"
        >
          {[
            {
              text: "Sketch the idea and the rough layout.",
              title: "Design",
              value: "design",
            },
            {
              text: "Build it with the real components.",
              title: "Develop",
              value: "develop",
            },
            {
              text: "Test with people and fix what hurts.",
              title: "Test",
              value: "test",
            },
            {
              text: "Ship it and watch the metrics.",
              title: "Launch",
              value: "launch",
            },
          ].map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.title}</AccordionTrigger>
              <AccordionContent>{item.text}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
      <Example
        id="accordion-horizontal-multiple"
        title="Accordion (horizontal, multiple)"
      >
        <Accordion
          className="h-48 max-w-3xl"
          defaultValue={["a", "b"]}
          multiple
          orientation="horizontal"
        >
          {["a", "b", "c"].map((value) => (
            <AccordionItem key={value} value={value}>
              <AccordionTrigger>Panel {value.toUpperCase()}</AccordionTrigger>
              <AccordionContent>
                Content of panel {value.toUpperCase()}.
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>

      <Example id="collapsible" title="Collapsible">
        <Collapsible
          className="w-full max-w-sm space-y-2"
          onOpenChange={({ open }) => setOpen(open)}
          open={open}
        >
          <div className="flex items-center justify-between gap-4">
            <h4 className="font-semibold text-sm">3 starred repositories</h4>
            <CollapsibleTrigger asChild>
              <Button aria-label="Toggle" size="icon-sm" variant="ghost">
                <ChevronsUpDownIcon aria-hidden="true" />
              </Button>
            </CollapsibleTrigger>
          </div>
          <div className="rounded-md border px-4 py-2 text-sm">ark-cn</div>
          <CollapsibleContent className="space-y-2">
            <div className="rounded-md border px-4 py-2 text-sm">ark-ui</div>
            <div className="rounded-md border px-4 py-2 text-sm">
              tanstack-start
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Example>

      <Example id="breadcrumb" title="Breadcrumb">
        <div className="flex flex-col gap-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">
                  <HomeIcon aria-hidden="true" className="size-4" />
                  <span className="sr-only">Home</span>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      aria-label="Show hidden items"
                      className="cursor-pointer rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      type="button"
                    >
                      <BreadcrumbEllipsis />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem value="docs">
                      Documentation
                    </DropdownMenuItem>
                    <DropdownMenuItem value="themes">Themes</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>Current</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </Example>

      <Example id="pagination" title="Pagination" note={`Page ${page} of 20`}>
        <div className="flex flex-col gap-6">
          <Pagination
            count={200}
            onPageChange={({ page }) => setPage(page)}
            page={page}
            pageSize={10}
          />
          <Pagination count={200} defaultPage={1} pageSize={10} showEdges />
          <Pagination count={50} defaultPage={2} pageSize={10} showLabels />
          <Pagination count={200} defaultPage={10} pageSize={10} size="sm" />
          <Pagination count={200} defaultPage={10} pageSize={10} size="lg" />
        </div>
      </Example>

      <Example
        id="stepper"
        title="Stepper"
        note="Next and Back move through the steps."
      >
        <Stepper count={3} defaultStep={1} linear>
          <StepperList>
            <StepperItem description="Your details" index={0} title="Account" />
            <StepperItem description="Choose a plan" index={1} title="Plan" />
            <StepperItem description="Review" index={2} title="Confirm" />
          </StepperList>
          <StepperContent index={0}>Account details form.</StepperContent>
          <StepperContent index={1}>Pick a plan.</StepperContent>
          <StepperContent index={2}>Review and confirm.</StepperContent>
          <StepperCompleted>All steps complete. 🎉</StepperCompleted>
          <div className="flex gap-2">
            <StepperPrev>Back</StepperPrev>
            <StepperNext>Next</StepperNext>
          </div>
        </Stepper>
      </Example>
      <Example id="stepper-vertical" title="Stepper (vertical)">
        <Stepper count={3} defaultStep={0} orientation="vertical">
          <StepperList>
            <StepperItem index={0} title="Create project" />
            <StepperItem index={1} title="Add members" />
            <StepperItem index={2} title="Launch" />
          </StepperList>
          <div className="flex flex-col gap-4">
            <StepperContent index={0}>Name your project.</StepperContent>
            <StepperContent index={1}>Invite your team.</StepperContent>
            <StepperContent index={2}>Ship it.</StepperContent>
            <StepperCompleted>Done!</StepperCompleted>
            <div className="flex gap-2">
              <StepperPrev>Back</StepperPrev>
              <StepperNext>Next</StepperNext>
            </div>
          </div>
        </Stepper>
      </Example>

      {(
        [
          {
            id: "default",
            note: "Numbered circles with the title beside them.",
          },
          { id: "centered", note: "The title sits under each circle." },
          {
            id: "icons",
            note: "Bigger circles with your own icons; a tick once finished.",
          },
          { id: "dots", note: "Tiny dots on a line. The most compact." },
          {
            id: "numbered",
            note: "Numbered circles on one line; finished steps turn green with a tick badge.",
          },
          { id: "bar", note: "A segmented progress bar." },
          {
            id: "cards",
            note: "Every step is a card; the current one is highlighted.",
          },
        ] as const
      ).map(({ id, note }) => (
        <Example
          id={`stepper-${id}`}
          key={id}
          note={note}
          title={`Stepper style: ${id}`}
        >
          <StyledStepper variant={id} />
        </Example>
      ))}
      <Example
        id="stepper-vertical-styles"
        note="The default, centered, icons and dots styles also run vertically."
        title="Stepper styles (vertical)"
      >
        <div className="grid gap-10 sm:grid-cols-2">
          {(["default", "icons", "dots", "centered", "numbered"] as const).map(
            (variant) => (
              <StyledStepper
                key={variant}
                orientation="vertical"
                variant={variant}
              />
            ),
          )}
        </div>
      </Example>
      <Example
        id="stepper-windowed"
        note="maxVisible shows a window of steps; the arrow buttons reveal the rest and the window follows the current step."
        title="Stepper with hidden steps (numbered)"
      >
        <Stepper count={5} defaultStep={2} maxVisible={8} variant="numbered">
          <StepperList>
            {[
              "Trade License Details",
              "Partners Details",
              "Company Registration Details",
              "Professionals",
              "Domains",
              // "Project Details",
              // "Attachments",
              // "Fee Details",
            ].map((title, i) => (
              <StepperItem index={i} key={title} title={title} />
            ))}
          </StepperList>
          <div className="flex gap-2">
            <StepperPrev size="sm">Back</StepperPrev>
            <StepperNext size="sm">Next</StepperNext>
          </div>
        </Stepper>
      </Example>
    </main>
  );
}
