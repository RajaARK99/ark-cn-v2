import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PasswordInput } from "./password-input";

describe("PasswordInput size", () => {
  it.each([
    ["sm", "h-7.5"],
    ["lg", "h-9.5"],
  ] as const)("applies the %s size to the input", (size, cls) => {
    const { container } = render(<PasswordInput size={size} />);
    const input = container.querySelector("input");
    expect(input?.className).toContain(cls);
  });
});
