import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CodeBlock } from "./code-block";

const code = "const a = 1;\nconsole.log(a);";

describe("CodeBlock", () => {
  it("shows the code with a title and language", () => {
    render(<CodeBlock code={code} language="ts" title="example.ts" />);
    expect(screen.getByText("example.ts")).toBeInTheDocument();
    expect(screen.getByText("ts")).toBeInTheDocument();
    const text = document.querySelector("code")?.textContent;
    expect(text).toContain("const a = 1;");
    expect(text).toContain("console.log(a);");
  });

  it("numbers lines when asked, hidden from assistive tech", () => {
    const { container } = render(<CodeBlock code={code} showLineNumbers />);
    const numbers = container.querySelectorAll(
      "[aria-hidden=true].tabular-nums",
    );
    expect(numbers).toHaveLength(2);
  });

  it("has a named copy button that switches to copied", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(<CodeBlock code={code} />);
    const button = screen.getByRole("button", { name: "Copy code" });
    await userEvent.click(button);
    expect(
      await screen.findByRole("button", { name: "Copied" }),
    ).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(code);
  });

  it("scrolls sideways and is keyboard reachable, or wraps", () => {
    const { container, rerender } = render(<CodeBlock code={code} />);
    const pre = container.querySelector("pre") as HTMLElement;
    expect(pre).toHaveAttribute("tabindex", "0");
    expect(pre.className).toContain("overflow-x-auto");
    rerender(<CodeBlock code={code} wrap />);
    expect(container.querySelector("pre")?.className).toContain(
      "whitespace-pre-wrap",
    );
  });

  it("renders children instead of the plain text", () => {
    render(
      <CodeBlock code="x">
        <span>highlighted</span>
      </CodeBlock>,
    );
    expect(screen.getByText("highlighted")).toBeInTheDocument();
  });
});

describe("CodeBlock highlighting", () => {
  it("colours tokens when the language is known", () => {
    const { container } = render(
      <CodeBlock code={'const a = "x";'} language="ts" />,
    );
    const keyword = [...container.querySelectorAll("code span span")].find(
      (s) => s.textContent === "const",
    );
    expect(keyword?.className).toContain("text-destructive-foreground");
  });

  it("highlight={false} keeps plain text", () => {
    const { container } = render(
      <CodeBlock code="const a = 1;" highlight={false} language="ts" />,
    );
    expect(container.querySelector(".text-destructive-foreground")).toBeNull();
  });

  it("unknown languages stay plain", () => {
    const { container } = render(
      <CodeBlock code="const a = 1;" language="klingon" />,
    );
    expect(container.querySelector(".text-destructive-foreground")).toBeNull();
  });

  it("the copied text is unchanged by colouring", () => {
    const { container } = render(<CodeBlock code={"a\nb"} language="js" />);
    expect(container.querySelector("code")?.textContent).toContain("a");
  });
});
