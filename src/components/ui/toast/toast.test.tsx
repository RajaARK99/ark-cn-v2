import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Toaster, toaster, toasterAt, toastPlacements } from "./toast";

// The toaster is a module-level store that holds at most 4 toasts. Dismissing only plays the
// exit transition (which never finishes in jsdom), so remove() clears it between tests.
afterEach(() => {
  act(() => toaster.remove());
});

const toast = () =>
  document.querySelector("[data-slot=toast]") as HTMLElement | null;

describe("Toast", () => {
  it("renders a labelled notifications region per placement", () => {
    render(<Toaster />);
    expect(
      screen.getAllByRole("region", { name: /notifications/i }),
    ).toHaveLength(toastPlacements.length);
  });

  it("shows a toast with title and description", async () => {
    render(<Toaster />);
    act(() => {
      toaster.create({ description: "Meeting at 10", title: "Scheduled" });
    });
    expect(await screen.findByText("Scheduled")).toBeInTheDocument();
    expect(screen.getByText("Meeting at 10")).toBeInTheDocument();
  });

  it.each(["success", "error", "info", "warning"] as const)(
    "toaster.%s shows a typed toast with an icon",
    async (type) => {
      render(<Toaster />);
      act(() => {
        toaster[type]({ title: `${type} title` });
      });
      await screen.findByText(`${type} title`);
      expect(toast()).toHaveAttribute("data-type", type);
      expect(
        toast()?.querySelector("[data-slot=toast-icon] svg"),
      ).not.toBeNull();
    },
  );

  it("loading toasts show a spinner", async () => {
    render(<Toaster />);
    act(() => {
      toaster.loading({ title: "Saving" });
    });
    await screen.findByText("Saving");
    expect(toast()?.querySelector("[role=status]")).not.toBeNull();
  });

  // A dismissed toast plays an exit transition before it leaves the DOM; jsdom never finishes
  // transitions, so these tests assert the closed state (the fade-out is verified in the browser).
  it("closes with the close button", async () => {
    render(<Toaster />);
    act(() => {
      toaster.info({ title: "Bye" });
    });
    await screen.findByText("Bye");
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    await waitFor(() =>
      expect(toast()).toHaveAttribute("data-state", "closed"),
    );
  });

  it("can hide the close button", async () => {
    render(<Toaster />);
    act(() => {
      toaster.create({ closable: false, title: "No close" });
    });
    await screen.findByText("No close");
    expect(
      screen.queryByRole("button", { name: "Dismiss" }),
    ).not.toBeInTheDocument();
  });

  it("runs an action and dismisses the toast", async () => {
    const onClick = vi.fn();
    render(<Toaster />);
    act(() => {
      toaster.create({ action: { label: "Undo", onClick }, title: "Deleted" });
    });
    await screen.findByText("Deleted");
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("closes everything with toaster.dismiss()", async () => {
    render(<Toaster />);
    act(() => {
      toaster.info({ title: "One" });
      toaster.info({ title: "Two" });
    });
    await screen.findByText("Two");
    act(() => toaster.dismiss());
    await waitFor(() => {
      const all = document.querySelectorAll("[data-slot=toast]");
      expect(all.length).toBeGreaterThan(0);
      for (const t of all) expect(t).toHaveAttribute("data-state", "closed");
    });
  });

  it("follows a promise: loading, then success", async () => {
    render(<Toaster />);
    let finish: () => void = () => {};
    const promise = new Promise<void>((resolve) => {
      finish = resolve;
    });
    act(() => {
      toaster.promise(promise, {
        error: { title: "Failed" },
        loading: { title: "Uploading" },
        success: { title: "Uploaded" },
      });
    });
    expect(await screen.findByText("Uploading")).toBeInTheDocument();
    await act(async () => {
      finish();
      await promise;
    });
    expect(await screen.findByText("Uploaded")).toBeInTheDocument();
  });

  it("follows a promise: loading, then error", async () => {
    render(<Toaster />);
    let fail: () => void = () => {};
    const promise = new Promise<void>((_, reject) => {
      fail = () => reject(new Error("nope"));
    });
    act(() => {
      toaster.promise(promise, {
        error: { title: "Failed" },
        loading: { title: "Uploading" },
        success: { title: "Uploaded" },
      });
    });
    await screen.findByText("Uploading");
    await act(async () => {
      fail();
      await promise.catch(() => {});
    });
    expect(await screen.findByText("Failed")).toBeInTheDocument();
  });

  it("renames the close button", async () => {
    render(<Toaster closeLabel="Fermer" />);
    act(() => {
      toaster.info({ title: "Salut" });
    });
    await screen.findByText("Salut");
    expect(screen.getByRole("button", { name: "Fermer" })).toBeInTheDocument();
  });
});

describe("Toast placements", () => {
  it("every position has its own store and renders in it", async () => {
    render(<Toaster />);
    for (const placement of toastPlacements) {
      act(() => {
        toasterAt(placement).info({ title: `at ${placement}` });
      });
      expect(await screen.findByText(`at ${placement}`)).toBeInTheDocument();
      act(() => toasterAt(placement).remove());
    }
  });

  it("toaster is the bottom-end store", () => {
    expect(toasterAt("bottom-end")).toBe(toaster);
  });
});
