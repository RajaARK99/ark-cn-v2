import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "./card";

describe("Card", () => {
  it("renders all slots with data-slot attributes", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Desc</CardDescription>
        </CardHeader>
        <CardPanel>Body</CardPanel>
        <CardFooter>Foot</CardFooter>
      </Card>,
    );
    expect(screen.getByText("Title")).toHaveAttribute(
      "data-slot",
      "card-title",
    );
    expect(screen.getByText("Desc")).toHaveAttribute(
      "data-slot",
      "card-description",
    );
    expect(screen.getByText("Body")).toHaveAttribute("data-slot", "card-panel");
    expect(screen.getByText("Foot")).toHaveAttribute(
      "data-slot",
      "card-footer",
    );
  });

  it("merges custom classes", () => {
    render(<Card className="max-w-sm">x</Card>);
    expect(screen.getByText("x").className).toContain("max-w-sm");
  });

  it("supports asChild", () => {
    render(
      <Card asChild>
        <section aria-label="Panel">x</section>
      </Card>,
    );
    expect(screen.getByRole("region", { name: "Panel" })).toHaveAttribute(
      "data-slot",
      "card",
    );
  });
});
