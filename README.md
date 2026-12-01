# ark-cn

A locally owned component library built on [Ark UI](https://ark-ui.com), Tailwind CSS v4 and TanStack Start, styled after COSS UI. Light/dark/system themes and LTR/RTL are built in.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm check      # biome
pnpm test
pnpm build
```

## Conventions

- Components: `src/components/ui/<name>/`
- Class merging: `cn` from `@/lib/utils` (the `cn` package; no clsx / tailwind-merge)
- Tokens: `src/styles/globals.css`
- RTL: logical utilities only; directional icons use `mirrorInRtl`

See `PROJECT_STATUS.md` for progress and `CLAUDE.md` for agent rules.
