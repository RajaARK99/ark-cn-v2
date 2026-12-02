import { Clipboard } from "@ark-ui/react/clipboard";
import { CheckIcon, CopyIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { resolveLanguage, tokenClass, tokenizeLines } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * Monospace code with a copy button. `code` is the text (also what gets copied).
 * `title` adds a header (file name), `showLineNumbers` numbers each line, and `wrap`
 * wraps long lines instead of scrolling. With a `language` it colours the code using a small built-in
 * tokenizer (`highlight={false}` turns it off); pass `children` to render your own nodes instead.
 */
export function CodeBlock({
  code,
  title,
  language,
  showLineNumbers = false,
  highlight = true,
  wrap = false,
  copyLabel = "Copy code",
  copiedLabel = "Copied",
  className,
  children,
  ...props
}: Omit<ComponentProps<"figure">, "children" | "title"> & {
  code: string;
  title?: ReactNode;
  /** Shown as a small tag and set as `data-language`. */
  language?: string;
  showLineNumbers?: boolean;
  /** Colour the code when `language` is ts, tsx, js, jsx, json, css, html or sh. Default true. */
  highlight?: boolean;
  wrap?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  children?: ReactNode;
}) {
  const text = code.replace(/\n$/, "");
  const lang = highlight ? resolveLanguage(language) : null;
  // With a known language each line is a list of coloured tokens; otherwise plain text.
  const lines = lang
    ? tokenizeLines(text, lang)
    : text.split("\n").map((l) => [{ text: l, type: "plain" as const }]);
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-lg border bg-muted/40 text-sm",
        className,
      )}
      data-language={language}
      data-slot="code-block"
      {...props}
    >
      <Clipboard.Root value={code}>
        <figcaption className="flex h-10 items-center justify-between gap-2 border-b bg-muted/50 ps-3 pe-1.5">
          <span className="flex min-w-0 items-center gap-2 font-medium text-muted-foreground text-xs">
            <span className="truncate">{title}</span>
            {language && (
              <span className="rounded bg-background px-1.5 py-0.5 uppercase tracking-wide">
                {language}
              </span>
            )}
          </span>
          <Clipboard.Control>
            <Clipboard.Context>
              {(clipboard) => (
                <Clipboard.Trigger asChild>
                  <Button
                    aria-label={clipboard.copied ? copiedLabel : copyLabel}
                    size="icon-sm"
                    variant="ghost"
                  >
                    {clipboard.copied ? (
                      <CheckIcon aria-hidden="true" />
                    ) : (
                      <CopyIcon aria-hidden="true" />
                    )}
                  </Button>
                </Clipboard.Trigger>
              )}
            </Clipboard.Context>
          </Clipboard.Control>
        </figcaption>
      </Clipboard.Root>
      <pre
        className={cn(
          "overflow-x-auto p-3 font-mono leading-6",
          wrap && "whitespace-pre-wrap break-words",
        )}
        // Scrollable regions must be keyboard reachable.
        tabIndex={0}
      >
        <code className="grid" data-slot="code-block-code">
          {children ??
            lines.map((line, i) => (
              <span className="flex" key={i}>
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="me-4 w-6 shrink-0 select-none text-end text-muted-foreground/60 tabular-nums"
                  >
                    {i + 1}
                  </span>
                )}
                <span>
                  {line.length === 0
                    ? " "
                    : line.map((t, j) => (
                        <span className={tokenClass[t.type]} key={j}>
                          {t.text}
                        </span>
                      ))}
                </span>
              </span>
            ))}
        </code>
      </pre>
    </figure>
  );
}
