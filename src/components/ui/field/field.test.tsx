import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { Textarea } from "../textarea";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRequiredIndicator,
} from "./field";

describe("Field", () => {
  it("links label and description to the input", () => {
    render(
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
        <FieldDescription>We never share it.</FieldDescription>
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("We never share it.");
  });

  it("shows the error and marks the input invalid when invalid", () => {
    render(
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
        <FieldError>Enter a valid email.</FieldError>
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email.");
  });

  it("hides the error while valid", () => {
    render(
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
        <FieldError>Enter a valid email.</FieldError>
      </Field>,
    );
    expect(screen.queryByText("Enter a valid email.")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Email")).not.toHaveAttribute("aria-invalid");
  });

  it("disables the control through the field", () => {
    render(
      <Field disabled>
        <FieldLabel>Name</FieldLabel>
        <Input type="text" />
      </Field>,
    );
    expect(screen.getByLabelText("Name")).toBeDisabled();
  });

  it("works with Textarea and shows a required indicator", () => {
    render(
      <Field required>
        <FieldLabel>
          Bio <FieldRequiredIndicator />
        </FieldLabel>
        <Textarea />
      </Field>,
    );
    const area = screen.getByRole("textbox");
    expect(area).toBeRequired();
    expect(screen.getByText("*")).toBeInTheDocument();
  });
});
