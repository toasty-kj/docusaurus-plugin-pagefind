---
---

Internal: solution-style tsconfig with project references so the IDE picks up the theme and spec configs, and `pnpm typecheck` now covers `src/theme/**` and spec files. Type-checking is now `strict`, with `@types/react` / `@types/react-dom` added as devDependencies. No change to the published package.
