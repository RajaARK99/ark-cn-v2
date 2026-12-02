import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
  it("is labelled and toggles on click", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch onCheckedChange={onCheckedChange}>Airplane mode</Switch>);
    const control = screen.getByRole("switch", { name: "Airplane mode" });
    expect(control).not.toBeChecked();
    await userEvent.click(screen.getByText("Airplane mode"));
    expect(control).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith({ checked: true });
  });

  it("toggles with the keyboard", async () => {
    render(<Switch>Notifications</Switch>);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("switch", { name: "Notifications" })).toBeChecked();
  });

  it("respects disabled", async () => {
    render(<Switch disabled>Locked</Switch>);
    await userEvent.click(screen.getByText("Locked"));
    expect(screen.getByRole("switch", { name: "Locked" })).not.toBeChecked();
  });
});
