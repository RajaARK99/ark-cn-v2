import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

function Demo() {
  return (
    <HoverCard closeDelay={0} openDelay={0}>
      <HoverCardTrigger asChild>
        <a href="#ark">@ark-cn</a>
      </HoverCardTrigger>
      <HoverCardContent>A component library.</HoverCardContent>
    </HoverCard>
  );
}

describe("HoverCard", () => {
  it("is unmounted until hovered", () => {
    render(<Demo />);
    expect(screen.queryByText("A component library.")).not.toBeInTheDocument();
  });

  it("opens on hover and closes when the pointer leaves", async () => {
    render(<Demo />);
    const link = screen.getByRole("link", { name: "@ark-cn" });
    await userEvent.hover(link);
    expect(await screen.findByText("A component library.")).toBeInTheDocument();
    await userEvent.unhover(link);
    await waitFor(() =>
      expect(
        screen.queryByText("A component library."),
      ).not.toBeInTheDocument(),
    );
  });

  it("opens on keyboard focus", async () => {
    render(<Demo />);
    await userEvent.tab();
    expect(await screen.findByText("A component library.")).toBeInTheDocument();
  });
});
