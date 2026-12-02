import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "./description-list";

describe("DescriptionList", () => {
  it("renders terms and details", () => {
    render(
      <DescriptionList>
        <DescriptionTerm>Plan</DescriptionTerm>
        <DescriptionDetails>Pro</DescriptionDetails>
      </DescriptionList>,
    );
    expect(screen.getByText("Plan").tagName).toBe("DT");
    expect(screen.getByText("Pro").tagName).toBe("DD");
  });

  it("is horizontal by default and can be stacked", () => {
    const { container, rerender } = render(<DescriptionList />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-layout",
      "horizontal",
    );
    expect(container.firstElementChild?.className).toContain("sm:grid-cols-");
    rerender(<DescriptionList layout="stacked" />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-layout",
      "stacked",
    );
    expect(container.firstElementChild?.className).not.toContain(
      "sm:grid-cols-",
    );
  });
});
