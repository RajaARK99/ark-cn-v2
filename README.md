# ark-cn

A locally owned component library built on [Ark UI](https://ark-ui.com), Tailwind CSS v4 and TanStack Start, styled after COSS UI. Light/dark/system themes and LTR/RTL are built in.

## Run

```bash
bun install
bun run dev        # http://localhost:3000
bun run typecheck
bun run check      # biome
bun run test
bun run build
```

## Conventions

- Components: `src/components/ui/<name>/`
- Class merging: `cn` from `@/lib/utils` (the `cn` package; no clsx / tailwind-merge)
- Tokens: `src/styles/globals.css`
- RTL: logical utilities only; directional icons use `mirrorInRtl`

See `PROJECT_STATUS.md` for progress and `CLAUDE.md` for agent rules.
