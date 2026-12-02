import { navSections } from "./nav-sections";

export interface DocPage {
  /** Route segment under /docs. */
  slug: string;
  title: string;
  description: string;
}

export interface DocGroup {
  title: string;
  pages: DocPage[];
}

/** The docs structure. Section lists inside each page come from `bun run docs:nav`. */
export const docGroups: DocGroup[] = [
  {
    pages: [
      {
        description: "Variants, sizes, loading, icon buttons, groups.",
        slug: "button",
        title: "Button",
      },
      {
        description:
          "Input, textarea, label, field, input group, password, search, OTP.",
        slug: "forms",
        title: "Forms",
      },
      {
        description:
          "Checkbox, radio, switch, slider, number input, file upload.",
        slug: "controls",
        title: "Controls",
      },
      {
        description:
          "Select with multiple, max selection, scrolling and states.",
        slug: "select",
        title: "Select",
      },
      {
        description: "Combobox, autocomplete and multi-select.",
        slug: "combobox",
        title: "Combobox",
      },
      {
        description: "Calendar, date picker, date and time input.",
        slug: "dates",
        title: "Date and calendar",
      },
      {
        description: "Toggle, segmented control, rating, tags input, editable.",
        slug: "more",
        title: "More inputs",
      },
      {
        description:
          "Required, invalid, disabled and read-only states; a live validating form.",
        slug: "validation",
        title: "Validation",
      },
    ],
    title: "Inputs",
  },
  {
    pages: [
      {
        description:
          "Dialog, alert dialog, sheet, drawer, popover, tooltip, menus, command.",
        slug: "overlays",
        title: "Overlays",
      },
      {
        description:
          "Tabs, accordion, breadcrumb, pagination, stepper, navigation menu.",
        slug: "navigation",
        title: "Navigation",
      },
      {
        description: "App sidebar: variants, collapse, layouts.",
        slug: "sidebar",
        title: "Sidebar",
      },
      { description: "Guided walkthroughs.", slug: "tour", title: "Tour" },
      {
        description: "On this page navigation.",
        slug: "toc",
        title: "Table of contents",
      },
    ],
    title: "Navigation and overlays",
  },
  {
    pages: [
      {
        description:
          "Alert, toast, progress, empty state, notification centre.",
        slug: "feedback",
        title: "Feedback",
      },
      {
        description: "Badge, card, separator, kbd, skeleton.",
        slug: "display",
        title: "Display",
      },
      {
        description: "Avatar, table, tag, stat, description list, timeline.",
        slug: "data",
        title: "Data display",
      },
      {
        description: "Data table (TanStack), code block, typography.",
        slug: "content",
        title: "Content",
      },
      {
        description: "Container, stack, grid.",
        slug: "layout",
        title: "Layout",
      },
    ],
    title: "Display and layout",
  },
  {
    pages: [
      {
        description: "Every carousel layout.",
        slug: "carousel",
        title: "Carousel",
      },
      {
        description: "Tree, QR code, colour picker, marquee and more.",
        slug: "widgets",
        title: "Widgets",
      },
      { description: "Crop images.", slug: "cropper", title: "Image cropper" },
    ],
    title: "Media and widgets",
  },
];

export const allPages = docGroups.flatMap((g) =>
  g.pages.map((p) => ({ ...p, group: g.title })),
);

export function sectionsOf(slug: string) {
  return navSections[slug] ?? [];
}

/** Flat search index: a page entry plus one per example section. */
export function searchIndex() {
  return allPages.flatMap((page) => [
    {
      group: page.group,
      hash: undefined as string | undefined,
      keywords: [page.description],
      label: page.title,
      slug: page.slug,
      value: `page:${page.slug}`,
    },
    ...sectionsOf(page.slug).map((s) => ({
      group: page.title,
      hash: s.id as string | undefined,
      keywords: [page.title],
      label: s.title,
      slug: page.slug,
      value: `section:${page.slug}#${s.id}`,
    })),
  ]);
}
