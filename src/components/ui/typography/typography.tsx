import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Page title. */
export function H1({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "scroll-m-20 text-balance font-semibold text-4xl tracking-tight",
        className,
      )}
      data-slot="h1"
      {...props}
    />
  );
}

/** Section heading. */
export function H2({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "scroll-m-20 border-b pb-2 font-semibold text-2xl tracking-tight",
        className,
      )}
      data-slot="h2"
      {...props}
    />
  );
}

export function H3({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "scroll-m-20 font-semibold text-xl tracking-tight",
        className,
      )}
      data-slot="h3"
      {...props}
    />
  );
}

export function H4({ className, ...props }: ComponentProps<"h4">) {
  return (
    <h4
      className={cn("scroll-m-20 font-semibold text-lg", className)}
      data-slot="h4"
      {...props}
    />
  );
}

/** Body paragraph with comfortable line height. */
export function P({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("leading-7 not-first:mt-4", className)}
      data-slot="p"
      {...props}
    />
  );
}

/** Larger intro paragraph. */
export function Lead({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("text-muted-foreground text-xl", className)}
      data-slot="lead"
      {...props}
    />
  );
}

export function Large({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("font-semibold text-lg", className)}
      data-slot="large"
      {...props}
    />
  );
}

export function Small({ className, ...props }: ComponentProps<"small">) {
  return (
    <small
      className={cn("font-medium text-sm leading-none", className)}
      data-slot="small"
      {...props}
    />
  );
}

/** De-emphasised helper text. */
export function Muted({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="muted"
      {...props}
    />
  );
}

export function Blockquote({
  className,
  ...props
}: ComponentProps<"blockquote">) {
  return (
    <blockquote
      className={cn(
        "mt-6 border-s-2 ps-6 text-muted-foreground italic",
        className,
      )}
      data-slot="blockquote"
      {...props}
    />
  );
}

/** Inline code. */
export function InlineCode({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "relative rounded bg-muted px-[0.3rem] py-[0.15rem] font-mono text-sm",
        className,
      )}
      data-slot="inline-code"
      {...props}
    />
  );
}

/** Bulleted (default) or numbered list. */
export function List({
  ordered = false,
  className,
  ...props
}: ComponentProps<"ul"> & { ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={cn(
        "my-4 ms-6 [&>li]:mt-2",
        ordered ? "list-decimal" : "list-disc",
        className,
      )}
      data-slot="list"
      {...(props as ComponentProps<"ol">)}
    />
  );
}

/** Wrap article content to style plain HTML children (headings, lists, links, code, quotes). */
export function Prose({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "max-w-prose text-foreground [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:mt-6 [&_blockquote]:border-s-2 [&_blockquote]:ps-6 [&_blockquote]:italic [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_h1]:font-semibold [&_h1]:text-4xl [&_h2]:mt-10 [&_h2]:border-b [&_h2]:pb-2 [&_h2]:font-semibold [&_h2]:text-2xl [&_h3]:mt-8 [&_h3]:font-semibold [&_h3]:text-xl [&_ol]:my-4 [&_ol]:ms-6 [&_ol]:list-decimal [&_p]:leading-7 [&_p]:not-first:mt-4 [&_ul]:my-4 [&_ul]:ms-6 [&_ul]:list-disc [&_li]:mt-2",
        className,
      )}
      data-slot="prose"
      {...props}
    />
  );
}
