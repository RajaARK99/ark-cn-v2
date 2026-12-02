import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Field, FieldLabel } from "../field";
import { NativeSelect } from "./native-select";

describe("NativeSelect", () => {
  it("selects an option natively", async () => {
    render(
      <NativeSelect aria-label="Country">
        <option value="us">United States</option>
        <option value="de">Germany</option>
      </NativeSelect>,
    );
    const select = screen.getByRole("combobox", { name: "Country" });
    await userEvent.selectOptions(select, "de");
    expect(select).toHaveValue("de");
  });

  it("links to a Field label and honours invalid", () => {
    render(
      <Field invalid>
        <FieldLabel>Country</FieldLabel>
        <NativeSelect>
          <option value="us">United States</option>
        </NativeSelect>
      </Field>,
    );
    expect(screen.getByLabelText("Country")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("applies size classes", () => {
    render(
      <NativeSelect aria-label="x" size="lg">
        <option>a</option>
      </NativeSelect>,
    );
    expect(screen.getByRole("combobox").className).toContain("min-h-10");
  });
});
