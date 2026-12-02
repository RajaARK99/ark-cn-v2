import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { JsonTree } from "./json-tree";

const data = {
  active: true,
  address: { city: "Anytown" },
  age: 30,
  manager: null,
  name: "John",
  tags: ["a", "b"],
};

describe("JsonTree", () => {
  it("shows top-level keys and values", () => {
    render(<JsonTree data={data} />);
    expect(screen.getByText("name")).toBeInTheDocument();
    expect(screen.getByText(/John/)).toBeInTheDocument();
    expect(screen.getByText("age")).toBeInTheDocument();
  });

  it("marks value types so they can be coloured", () => {
    const { container } = render(<JsonTree data={data} />);
    for (const type of ["string", "number", "boolean", "null"]) {
      expect(container.querySelector(`[data-type=${type}]`)).not.toBeNull();
    }
  });

  it("nested objects are collapsed until opened", async () => {
    render(<JsonTree data={data} defaultExpandedDepth={1} />);
    expect(screen.queryByText("city")).not.toBeVisible();
    await userEvent.click(screen.getByText("address"));
    expect(screen.getByText("city")).toBeVisible();
  });

  it("defaultExpandedDepth opens more levels", () => {
    render(<JsonTree data={data} defaultExpandedDepth={3} />);
    expect(screen.getByText("city")).toBeVisible();
  });
});
