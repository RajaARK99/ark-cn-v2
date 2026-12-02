import {
  TreeView as ArkTreeView,
  createTreeCollection,
} from "@ark-ui/react/tree-view";
import {
  CheckIcon,
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  MinusIcon,
} from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  disabled?: boolean;
}

const rowClass =
  "flex w-full cursor-pointer select-none items-center gap-1.5 rounded-md py-1.5 pe-2 text-start text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-[selected]:bg-accent data-[selected]:font-medium data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

/** Indent by depth: Ark exposes the level as `--depth`. */
const indent = {
  paddingInlineStart: "calc(0.5rem + (var(--depth) - 1) * 1rem)",
};

/** A checkbox that checks a node and all its descendants (a mixed box when only some are checked). */
function Check() {
  return (
    <ArkTreeView.NodeCheckbox className="relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[.25rem] border border-input bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:text-primary-foreground">
      <ArkTreeView.NodeCheckboxIndicator
        indeterminate={
          <MinusIcon aria-hidden="true" className="size-3" strokeWidth={3} />
        }
      >
        <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />
      </ArkTreeView.NodeCheckboxIndicator>
    </ArkTreeView.NodeCheckbox>
  );
}

function Node({
  node,
  indexPath,
  renderIcon,
  checkable,
}: {
  node: TreeNode;
  indexPath: number[];
  renderIcon?: (node: TreeNode, expanded: boolean) => ReactNode;
  checkable: boolean;
}) {
  return (
    <ArkTreeView.NodeProvider indexPath={indexPath} node={node}>
      <ArkTreeView.NodeContext>
        {(state) =>
          node.children ? (
            <ArkTreeView.Branch>
              <ArkTreeView.BranchControl className={rowClass} style={indent}>
                <ArkTreeView.BranchIndicator className="transition-transform data-[state=open]:rotate-90 rtl:data-[state=open]:-rotate-90">
                  <ChevronRightIcon
                    aria-hidden="true"
                    className={cn("size-3.5", mirrorInRtl)}
                  />
                </ArkTreeView.BranchIndicator>
                {checkable && <Check />}
                <ArkTreeView.BranchText className="flex min-w-0 flex-1 items-center gap-1.5">
                  {renderIcon ? (
                    renderIcon(node, state.expanded)
                  ) : state.expanded ? (
                    <FolderOpenIcon aria-hidden="true" />
                  ) : (
                    <FolderIcon aria-hidden="true" />
                  )}
                  <span className="truncate">{node.name}</span>
                </ArkTreeView.BranchText>
              </ArkTreeView.BranchControl>
              <ArkTreeView.BranchContent className="relative overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <ArkTreeView.BranchIndentGuide className="pointer-events-none absolute inset-y-0 w-px bg-border [inset-inline-start:calc(0.5rem+(var(--depth)-1)*1rem+0.5rem)]" />
                {node.children.map((child, index) => (
                  <Node
                    indexPath={[...indexPath, index]}
                    key={child.id}
                    node={child}
                    renderIcon={renderIcon}
                    checkable={checkable}
                  />
                ))}
              </ArkTreeView.BranchContent>
            </ArkTreeView.Branch>
          ) : (
            <ArkTreeView.Item className={rowClass} style={indent}>
              {checkable && (
                <span className="ms-5 inline-flex">
                  <Check />
                </span>
              )}
              <ArkTreeView.ItemText
                className={cn(
                  "flex min-w-0 flex-1 items-center gap-1.5",
                  !checkable && "ps-5",
                )}
              >
                {renderIcon ? (
                  renderIcon(node, false)
                ) : (
                  <FileIcon aria-hidden="true" />
                )}
                <span className="truncate">{node.name}</span>
              </ArkTreeView.ItemText>
            </ArkTreeView.Item>
          )
        }
      </ArkTreeView.NodeContext>
    </ArkTreeView.NodeProvider>
  );
}

/**
 * A tree of folders and items. Pass `nodes` (`{ id, name, children?, disabled? }`).
 * Props from Ark: `defaultExpandedValue` / `expandedValue` / `onExpandedChange({ expandedValue })`,
 * `defaultSelectedValue` / `selectedValue` / `onSelectionChange({ selectedValue })`,
 * `selectionMode` (`single` or `multiple`). Arrow keys move, Right/Left open and close,
 * Enter selects, and typing jumps to a match. `renderIcon` swaps the default icons.
 */
export function TreeView({
  nodes,
  label,
  renderIcon,
  checkable = false,
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ArkTreeView.Root<TreeNode>>,
  "collection" | "children"
> & {
  nodes: TreeNode[];
  label?: ReactNode;
  renderIcon?: (node: TreeNode, expanded: boolean) => ReactNode;
  /** A checkbox per node (checking a folder checks everything inside). Use `checkedValue` / `onCheckedChange`. */
  checkable?: boolean;
}) {
  const collection = useMemo(
    () =>
      createTreeCollection<TreeNode>({
        nodeToString: (n: TreeNode) => n.name,
        nodeToValue: (n: TreeNode) => n.id,
        rootNode: { id: "ROOT", name: "", children: nodes },
      }),
    [nodes],
  );
  return (
    <ArkTreeView.Root
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}
      collection={collection}
      data-slot="tree-view"
      {...props}
    >
      {label && (
        <ArkTreeView.Label className="font-medium text-sm">
          {label}
        </ArkTreeView.Label>
      )}
      <ArkTreeView.Tree className="flex flex-col">
        {collection.rootNode.children?.map((node, index) => (
          <Node
            indexPath={[index]}
            key={node.id}
            node={node}
            renderIcon={renderIcon}
            checkable={checkable}
          />
        ))}
      </ArkTreeView.Tree>
    </ArkTreeView.Root>
  );
}
