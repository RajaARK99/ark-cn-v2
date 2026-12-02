import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { type TreeNode, TreeView } from "./tree-view";

const nodes: TreeNode[] = [
  {
    children: [
      { id: "src/app.tsx", name: "app.tsx" },
      {
        children: [{ id: "src/lib/utils.ts", name: "utils.ts" }],
        id: "src/lib",
        name: "lib",
      },
    ],
    id: "src",
    name: "src",
  },
  { id: "package.json", name: "package.json" },
  { disabled: true, id: "locked.txt", name: "locked.txt" },
];

describe("TreeView", () => {
  it("is a tree with a label and the top-level nodes", () => {
    render(<TreeView label="Files" nodes={nodes} />);
    expect(screen.getByRole("tree")).toBeInTheDocument();
    expect(screen.getByText("Files")).toBeInTheDocument();
    expect(screen.getByText("src")).toBeInTheDocument();
    expect(screen.getByText("package.json")).toBeInTheDocument();
  });

  it("branches are collapsed until opened", async () => {
    render(<TreeView nodes={nodes} />);
    const branch = screen
      .getByText("src")
      .closest("[role=treeitem]") as HTMLElement;
    expect(branch).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(screen.getByText("src"));
    expect(branch).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("app.tsx")).toBeVisible();
  });

  it("respects defaultExpandedValue", () => {
    render(
      <TreeView defaultExpandedValue={["src", "src/lib"]} nodes={nodes} />,
    );
    expect(screen.getByText("utils.ts")).toBeVisible();
  });

  it("selecting an item reports it", async () => {
    const onSelectionChange = vi.fn();
    render(<TreeView nodes={nodes} onSelectionChange={onSelectionChange} />);
    await userEvent.click(screen.getByText("package.json"));
    expect(onSelectionChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedValue: ["package.json"] }),
    );
  });

  it("supports multiple selection", async () => {
    const onSelectionChange = vi.fn();
    render(
      <TreeView
        nodes={nodes}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
      />,
    );
    await userEvent.click(screen.getByText("package.json"));
    await userEvent.keyboard("{Control>}");
    await userEvent.click(screen.getByText("src"));
    expect(onSelectionChange).toHaveBeenCalled();
  });

  it("renders a custom icon", () => {
    render(
      <TreeView
        nodes={nodes}
        renderIcon={(n) => <span data-testid={`icon-${n.id}`} />}
      />,
    );
    expect(screen.getByTestId("icon-package.json")).toBeInTheDocument();
  });
});

describe("TreeView checkable", () => {
  it("shows a checkbox per node", () => {
    const { container } = render(<TreeView checkable nodes={nodes} />);
    expect(
      container.querySelectorAll("[data-part=node-checkbox]").length,
    ).toBeGreaterThanOrEqual(3);
  });

  it("checking a folder checks its children and reports the values", async () => {
    const onCheckedChange = vi.fn();
    const { container } = render(
      <TreeView
        checkable
        defaultExpandedValue={["src"]}
        nodes={nodes}
        onCheckedChange={onCheckedChange}
      />,
    );
    const first = container.querySelector(
      "[data-part=node-checkbox]",
    ) as HTMLElement;
    await userEvent.click(first);
    const last = onCheckedChange.mock.calls.at(-1)?.[0]
      .checkedValue as string[];
    expect(last).toContain("src/app.tsx");
  });
});
