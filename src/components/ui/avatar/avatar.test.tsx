import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "./avatar";

describe("Avatar", () => {
  it("shows the fallback when the image has not loaded", () => {
    render(
      <Avatar aria-label="Ada Lovelace">
        <AvatarImage src="/missing.png" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("AL")).toBeInTheDocument();
  });

  it("applies size and shape", () => {
    const { container } = render(
      <Avatar shape="square" size="xl">
        <AvatarFallback>X</AvatarFallback>
      </Avatar>,
    );
    const root = container.querySelector("[data-slot=avatar]");
    expect(root?.className).toContain("size-12");
    expect(root?.className).toContain("rounded-lg");
  });

  it("defaults to a small circle", () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>X</AvatarFallback>
      </Avatar>,
    );
    const root = container.querySelector("[data-slot=avatar]");
    expect(root?.className).toContain("size-8");
    expect(root?.className).toContain("rounded-full");
  });

  it("group shows a +N tail past max", () => {
    render(
      <AvatarGroup aria-label="Team" max={2} total={5}>
        <Avatar>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>B</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
      </AvatarGroup>,
    );
    expect(screen.queryByText("C")).toBeNull();
    expect(screen.getByText("+3")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Team" })).toBeInTheDocument();
  });

  it("group without max shows everyone and no tail", () => {
    render(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>B</AvatarFallback>
        </Avatar>
      </AvatarGroup>,
    );
    expect(screen.queryByText(/^\+/)).toBeNull();
  });
});
