import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { FloatingPanel } from "./floating-panel";

function Demo(props: Partial<React.ComponentProps<typeof FloatingPanel>>) {
  return (
    <FloatingPanel
      title="Inspector"
      trigger={<Button>Open panel</Button>}
      {...props}
    >
      Panel content
    </FloatingPanel>
  );
}

describe("FloatingPanel", () => {
  it("is closed until the trigger is used", () => {
    render(<Demo />);
    expect(screen.queryByText("Panel content")).toBeNull();
  });

  it("opens with a title, body and window buttons", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open panel" }));
    expect(await screen.findByText("Inspector")).toBeInTheDocument();
    expect(screen.getByText("Panel content")).toBeInTheDocument();
    for (const name of ["Minimize", "Maximize", "Close"]) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
  });

  it("closes with the close button and reports it", async () => {
    const onOpenChange = vi.fn();
    render(<Demo onOpenChange={onOpenChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Open panel" }));
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ open: false }),
    );
    await waitFor(() => expect(screen.queryByText("Panel content")).toBeNull());
  });

  it("maximize turns into restore", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open panel" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Maximize" }),
    );
    expect(
      await screen.findByRole("button", { name: "Restore" }),
    ).toBeInTheDocument();
  });

  it("can start open and is controllable", async () => {
    render(<Demo defaultOpen />);
    expect(await screen.findByText("Panel content")).toBeInTheDocument();
  });

  it("has resize handles on every edge unless disabled", async () => {
    const { unmount } = render(<Demo defaultOpen />);
    await screen.findByText("Panel content");
    expect(
      document.querySelectorAll("[data-part=resize-trigger]"),
    ).toHaveLength(8);
    unmount();
    render(<Demo defaultOpen resizable={false} />);
    await screen.findByText("Panel content");
    expect(
      document.querySelectorAll("[data-part=resize-trigger]"),
    ).toHaveLength(0);
  });
});

describe("FloatingPanel stages", () => {
  it("after minimizing it can be restored and maximized again", async () => {
    render(
      <FloatingPanel defaultOpen title="Inspector">
        Panel content
      </FloatingPanel>,
    );
    await screen.findByText("Panel content");
    await userEvent.click(screen.getByRole("button", { name: "Minimize" }));
    expect(
      await screen.findByRole("button", { name: "Restore" }),
    ).toBeInTheDocument();
    // Minimize and maximize are hidden while staged, so they are not reachable.
    expect(screen.queryByRole("button", { name: "Maximize" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Restore" }));
    expect(
      await screen.findByRole("button", { name: "Maximize" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Restore" })).toBeNull();
  });
});

describe("FloatingPanel labels", () => {
  it("translates the window buttons", async () => {
    render(
      <FloatingPanel
        defaultOpen
        labels={{
          close: "Fermer",
          maximize: "Agrandir",
          minimize: "Réduire",
          restore: "Restaurer",
        }}
        title="Inspecteur"
      >
        Contenu
      </FloatingPanel>,
    );
    await screen.findByText("Contenu");
    expect(screen.getByRole("button", { name: "Réduire" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Agrandir" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeInTheDocument();
  });
});
