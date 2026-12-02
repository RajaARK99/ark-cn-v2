import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";

describe("Alert", () => {
  it("renders title and description inside a status region by default", () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something happened</AlertDescription>
      </Alert>,
    );
    const alert = screen.getByRole("status");
    expect(alert).toHaveTextContent("Heads up");
    expect(alert).toHaveTextContent("Something happened");
  });

  it.each([
    ["error", "alert"],
    ["warning", "alert"],
    ["info", "status"],
    ["success", "status"],
    ["default", "status"],
  ] as const)("variant %s uses role=%s", (variant, role) => {
    render(<Alert variant={variant}>x</Alert>);
    expect(screen.getByRole(role)).toHaveAttribute("data-variant", variant);
  });

  it("lets you override the role", () => {
    render(
      <Alert role="alert" variant="info">
        x
      </Alert>,
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it.each(["info", "success", "warning", "error"] as const)(
    "shows a decorative icon for %s",
    (variant) => {
      const { container } = render(<Alert variant={variant}>x</Alert>);
      const icon = container.querySelector("svg");
      expect(icon).not.toBeNull();
      expect(icon).toHaveAttribute("aria-hidden", "true");
    },
  );

  it("shows no icon for the default variant, and honours icon={null}", () => {
    const { container, rerender } = render(<Alert>x</Alert>);
    expect(container.querySelector("svg")).toBeNull();
    rerender(
      <Alert icon={null} variant="success">
        x
      </Alert>,
    );
    expect(container.querySelector("svg")).toBeNull();
  });

  it("accepts a custom icon", () => {
    render(
      <Alert icon={<span data-testid="mine" />} variant="info">
        x
      </Alert>,
    );
    expect(screen.getByTestId("mine")).toBeInTheDocument();
  });

  it("tints each variant with its semantic token", () => {
    const { rerender } = render(<Alert variant="error">x</Alert>);
    expect(screen.getByRole("alert").className).toContain(
      "text-destructive-foreground",
    );
    rerender(<Alert variant="success">x</Alert>);
    expect(screen.getByRole("status").className).toContain(
      "text-success-foreground",
    );
    rerender(<Alert variant="warning">x</Alert>);
    expect(screen.getByRole("alert").className).toContain(
      "text-warning-foreground",
    );
    rerender(<Alert variant="info">x</Alert>);
    expect(screen.getByRole("status").className).toContain(
      "text-info-foreground",
    );
  });

  it("renders an action at the end and reserves room for it", () => {
    render(
      <Alert variant="info">
        <AlertTitle>Update</AlertTitle>
        <AlertAction>
          <button type="button">Install</button>
        </AlertAction>
      </Alert>,
    );
    expect(screen.getByRole("button", { name: "Install" })).toBeInTheDocument();
    expect(screen.getByRole("status").className).toContain(
      "has-data-[slot=alert-action]:pe-24",
    );
    expect(screen.getByRole("button").parentElement?.className).toContain(
      "end-3",
    );
  });

  it("merges custom classes", () => {
    render(<Alert className="max-w-sm">x</Alert>);
    expect(screen.getByRole("status").className).toContain("max-w-sm");
  });
});
