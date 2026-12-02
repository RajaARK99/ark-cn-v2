import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SignaturePad } from "./signature-pad";

describe("SignaturePad", () => {
  // The clear button stays hidden until something has been drawn.
  it("renders a labelled drawing surface with a clear button", () => {
    const { container } = render(<SignaturePad label="Signature" />);
    expect(container.querySelector("label")).toHaveTextContent("Signature");
    expect(
      container.querySelector("[data-part=clear-trigger]"),
    ).toHaveAttribute("aria-label", "Clear signature");
  });

  it("shows the placeholder hint", () => {
    render(<SignaturePad label="Sign" placeholder="Sign above the line" />);
    expect(screen.getByText("Sign above the line")).toBeInTheDocument();
  });

  it("has a hidden input that posts with a form", () => {
    const { container } = render(
      <SignaturePad label="Sign" name="signature" />,
    );
    expect(container.querySelector("input[hidden]")).not.toBeNull();
  });

  it("sets the height in pixels", () => {
    const { container } = render(<SignaturePad height={200} label="Sign" />);
    expect(container.querySelector("[data-part=control]")).toHaveStyle({
      height: "200px",
    });
  });

  it("passes the clear label to the button", () => {
    const { container } = render(
      <SignaturePad clearLabel="Effacer" label="Signature" />,
    );
    const clear = container.querySelector("[data-part=clear-trigger]");
    expect(clear).toHaveAttribute("aria-label", "Effacer");
  });
});
