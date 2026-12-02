import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";

function Demo({ onConfirm = () => {} }: { onConfirm?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Delete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} variant="destructive">
            Yes, delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

const open = async () => {
  await userEvent.click(screen.getByRole("button", { name: "Delete" }));
  return screen.findByRole("alertdialog", { name: "Are you sure?" });
};

describe("AlertDialog", () => {
  it("opens as an alertdialog with name and description", async () => {
    render(<Demo />);
    const dialog = await open();
    expect(dialog).toHaveAccessibleDescription("This cannot be undone.");
  });

  it("has no X button", async () => {
    render(<Demo />);
    await open();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it("does not close when you click outside", async () => {
    render(<Demo />);
    await open();
    // The open modal sets pointer-events: none on the page, so simulate the raw events.
    fireEvent.pointerDown(document.body);
    fireEvent.mouseDown(document.body);
    fireEvent.click(document.body);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("cancel closes without running the action", async () => {
    const onConfirm = vi.fn();
    render(<Demo onConfirm={onConfirm} />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("the action runs its handler and closes", async () => {
    const onConfirm = vi.fn();
    render(<Demo onConfirm={onConfirm} />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Yes, delete" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
  });

  it("styles the action with the given variant and cancel as outline", async () => {
    render(<Demo />);
    await open();
    expect(
      screen.getByRole("button", { name: "Yes, delete" }).className,
    ).toContain("bg-destructive");
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain(
      "bg-popover",
    );
  });
});
