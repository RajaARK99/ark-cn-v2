import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Label } from "./label";

describe("Label", () => {
  it("labels a control via htmlFor", () => {
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <input id="name" />
      </>,
    );
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
  });

  it("merges custom classes", () => {
    render(<Label className="text-lg">Name</Label>);
    expect(screen.getByText("Name").className).toContain("text-lg");
  });
});
