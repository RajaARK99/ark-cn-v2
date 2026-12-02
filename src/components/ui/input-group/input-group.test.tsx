import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchIcon } from "lucide-react";
import { describe, expect, it } from "vitest";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";

describe("InputGroup", () => {
  it("renders a group containing an input and addon", () => {
    render(
      <InputGroup>
        <InputGroupInput aria-label="Search" type="search" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(screen.getByRole("group")).toBeInTheDocument();
    expect(
      screen.getByRole("searchbox", { name: "Search" }),
    ).toBeInTheDocument();
  });

  it("focuses the input when the addon is pressed", async () => {
    render(
      <InputGroup>
        <InputGroupInput aria-label="Url" type="text" />
        <InputGroupAddon data-testid="addon">https://</InputGroupAddon>
      </InputGroup>,
    );
    await userEvent.click(screen.getByTestId("addon"));
    expect(screen.getByRole("textbox", { name: "Url" })).toHaveFocus();
  });

  it("sets data-align on the addon", () => {
    render(
      <InputGroup>
        <InputGroupInput aria-label="x" type="text" />
        <InputGroupAddon align="inline-end" data-testid="addon">
          .com
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(screen.getByTestId("addon")).toHaveAttribute(
      "data-align",
      "inline-end",
    );
  });
});
