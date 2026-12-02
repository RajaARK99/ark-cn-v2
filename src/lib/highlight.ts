/**
 * A small, dependency-free syntax tokenizer for the code block. It is not a full parser: it handles the
 * common cases (comments, strings, numbers, keywords, calls, types) for TypeScript / JavaScript / JSX,
 * JSON, CSS, HTML and shell snippets, which is enough for documentation examples.
 */
export type TokenType =
  | "comment"
  | "string"
  | "number"
  | "keyword"
  | "function"
  | "type"
  | "key"
  | "tag"
  | "attr"
  | "flag"
  | "plain";

export interface Token {
  type: TokenType;
  text: string;
}

export type Language =
  | "ts"
  | "tsx"
  | "js"
  | "jsx"
  | "json"
  | "css"
  | "html"
  | "sh";

const aliases: Record<string, Language> = {
  bash: "sh",
  css: "css",
  html: "html",
  javascript: "js",
  js: "js",
  json: "json",
  jsx: "jsx",
  shell: "sh",
  sh: "sh",
  ts: "ts",
  tsx: "tsx",
  typescript: "ts",
  zsh: "sh",
};

export function resolveLanguage(name: string | undefined): Language | null {
  return name ? (aliases[name.toLowerCase()] ?? null) : null;
}

const jsKeywords = new Set(
  (
    "as async await break case catch class const continue default delete do else enum export extends " +
    "finally for from function if implements import in instanceof interface let new of return static " +
    "switch this throw try type typeof var void while yield keyof readonly satisfies declare abstract " +
    "true false null undefined"
  ).split(" "),
);

type Rule = [RegExp, TokenType | ((m: RegExpExecArray) => TokenType)];

const jsRules: Rule[] = [
  [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, "comment"],
  [/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\[\s\S])*`/y, "string"],
  [/<\/?[A-Za-z][\w.]*(?=[\s/>])/y, "tag"],
  [/\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b|0x[\da-f]+/iy, "number"],
  [
    /[A-Za-z_$][\w$]*/y,
    (m) => {
      const w = m[0];
      if (jsKeywords.has(w)) return "keyword";
      if (/^[A-Z]/.test(w)) return "type";
      return "plain";
    },
  ],
];

const jsonRules: Rule[] = [
  [/"(?:[^"\\\n]|\\.)*"(?=\s*:)/y, "key"],
  [/"(?:[^"\\\n]|\\.)*"/y, "string"],
  [/-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/iy, "number"],
  [/\b(?:true|false|null)\b/y, "keyword"],
];

const cssRules: Rule[] = [
  [/\/\*[\s\S]*?\*\//y, "comment"],
  [/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y, "string"],
  [/@[\w-]+/y, "keyword"],
  [/#[\da-f]{3,8}\b/iy, "number"],
  [/-?\d*\.?\d+(?:px|rem|em|%|vh|vw|deg|s|ms)?\b/y, "number"],
  [/--[\w-]+|[\w-]+(?=\s*:)/y, "key"],
];

const htmlRules: Rule[] = [
  [/<!--[\s\S]*?-->/y, "comment"],
  [/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y, "string"],
  [/<\/?[A-Za-z][\w-]*/y, "tag"],
  [/[\w:-]+(?==)/y, "attr"],
];

const shRules: Rule[] = [
  [/#[^\n]*/y, "comment"],
  [/"(?:[^"\\]|\\[\s\S])*"|'[^']*'/y, "string"],
  [/(?<=\s|^)--?[A-Za-z][\w-]*/y, "flag"],
  [/\b\d+\b/y, "number"],
];

const ruleSets: Record<Language, Rule[]> = {
  css: cssRules,
  html: htmlRules,
  js: jsRules,
  json: jsonRules,
  jsx: jsRules,
  sh: shRules,
  ts: jsRules,
  tsx: jsRules,
};

function pushToken(tokens: Token[], type: TokenType, text: string) {
  const last = tokens[tokens.length - 1];
  if (last && last.type === type) {
    last.text += text;
  } else {
    tokens.push({ text, type });
  }
}

/** Splits `code` into typed tokens. Unknown text is `plain`. */
export function tokenize(code: string, language: Language): Token[] {
  const rules = ruleSets[language];
  const tokens: Token[] = [];
  let i = 0;
  let lineStart = true;
  while (i < code.length) {
    let matched = false;
    for (const [re, kind] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m.index === i && m[0].length > 0) {
        let type = typeof kind === "function" ? kind(m) : kind;
        // A call: identifier directly followed by "(".
        if (
          language !== "json" &&
          language !== "css" &&
          type === "plain" &&
          code[i + m[0].length] === "("
        ) {
          type = "function";
        }
        pushToken(tokens, type, m[0]);
        i += m[0].length;
        matched = true;
        lineStart = false;
        break;
      }
    }
    if (matched) continue;
    const ch = code[i] as string;
    // First word of a shell line is the command.
    if (language === "sh" && lineStart && /[A-Za-z]/.test(ch)) {
      const w = /^[\w./-]+/.exec(code.slice(i))?.[0] ?? ch;
      pushToken(tokens, "function", w);
      i += w.length;
      lineStart = false;
      continue;
    }
    pushToken(tokens, "plain", ch);
    if (ch === "\n") {
      lineStart = true;
    } else if (!/\s/.test(ch)) {
      lineStart = false;
    }
    i += 1;
  }
  return tokens;
}

/** Tokens grouped by line (tokens that contain newlines, like block comments, are split). */
export function tokenizeLines(code: string, language: Language): Token[][] {
  const lines: Token[][] = [[]];
  for (const token of tokenize(code, language)) {
    const parts = token.text.split("\n");
    parts.forEach((part, index) => {
      if (index > 0) {
        lines.push([]);
      }
      if (part) {
        lines[lines.length - 1]?.push({ text: part, type: token.type });
      }
    });
  }
  return lines;
}

/** Tailwind classes per token type, using semantic colour tokens only. */
export const tokenClass: Record<TokenType, string> = {
  attr: "text-warning-foreground",
  comment: "text-muted-foreground italic",
  flag: "text-warning-foreground",
  function: "text-info-foreground",
  key: "text-info-foreground",
  keyword: "text-destructive-foreground",
  number: "text-warning-foreground",
  plain: "",
  string: "text-success-foreground",
  tag: "text-info-foreground",
  type: "text-warning-foreground",
};
