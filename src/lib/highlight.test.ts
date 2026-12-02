import { describe, expect, it } from "vitest";
import { resolveLanguage, tokenize, tokenizeLines } from "./highlight";

const types = (code: string, lang: Parameters<typeof tokenize>[1]) =>
  tokenize(code, lang)
    .filter((t) => t.type !== "plain")
    .map((t) => `${t.type}:${t.text}`);

describe("highlight", () => {
  it("resolves language names and aliases", () => {
    expect(resolveLanguage("TypeScript")).toBe("ts");
    expect(resolveLanguage("bash")).toBe("sh");
    expect(resolveLanguage("klingon")).toBeNull();
    expect(resolveLanguage(undefined)).toBeNull();
  });

  it("tokenizes keywords, strings, numbers, calls and types", () => {
    expect(types(`const n: Foo = add("a", 42); // done`, "ts")).toEqual([
      "keyword:const",
      "type:Foo",
      "function:add",
      'string:"a"',
      "number:42",
      "comment:// done",
    ]);
  });

  it("handles template strings and block comments spanning lines", () => {
    const lines = tokenizeLines("/* a\nb */\nlet x = `1\n2`;", "js");
    expect(lines).toHaveLength(4);
    expect(lines[0]?.[0]).toEqual({ text: "/* a", type: "comment" });
    expect(lines[1]?.[0]).toEqual({ text: "b */", type: "comment" });
  });

  it("colours JSX tags", () => {
    expect(types("<Button size='sm'>Hi</Button>", "tsx")).toContain(
      "tag:<Button",
    );
  });

  it("json keys differ from string values", () => {
    expect(types('{"a": "b", "n": 1, "ok": true}', "json")).toEqual([
      'key:"a"',
      'string:"b"',
      'key:"n"',
      "number:1",
      'key:"ok"',
      "keyword:true",
    ]);
  });

  it("css properties, at-rules, colours and numbers", () => {
    const t = types("@media (x) { a { color: #fff; margin: 4px; } }", "css");
    expect(t).toContain("keyword:@media");
    expect(t).toContain("key:color");
    expect(t).toContain("number:#fff");
    expect(t).toContain("number:4px");
  });

  it("shell commands, flags and comments", () => {
    const t = types("bun add -D vitest # dev dep\nbun run build --watch", "sh");
    expect(t).toContain("function:bun");
    expect(t).toContain("flag:-D");
    expect(t).toContain("comment:# dev dep");
    expect(t).toContain("flag:--watch");
  });

  it("never loses or reorders text", () => {
    const code = `import { a } from "b"; // x\nconst y = <div className="z">{1}</div>;`;
    const joined = tokenize(code, "tsx")
      .map((t) => t.text)
      .join("");
    expect(joined).toBe(code);
  });
});
