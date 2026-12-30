# Conventions

The complete, enforced conventions for this repo. They live at the repo root and apply to
`backend/`, `frontend/` and `admin/` alike. Commit and PR checks run automatically
(`.husky/commit-msg`, `.github/workflows/`), so these are rules, not suggestions.

---

## 1. Commit format (Conventional Commits)

```
type(scope): subject

[optional body — what & why, wrapped at 100]

[optional footer — BREAKING CHANGE: … / Closes #123]
```

Example: `feat(player): resume from the last watched position`

- **subject**: imperative mood ("add", not "added"/"adds"), lowercase first letter, no trailing period, ≤ 100 chars for the whole header.
- **body**: explain _why_, not _how_. Optional.
- Enforced by commitlint on every `git commit`.

## 2. Types

| type       | use for                                                           |
| ---------- | ----------------------------------------------------------------- |
| `feat`     | a new capability the user can see                                 |
| `fix`      | a bug fix                                                         |
| `refactor` | behaviour-preserving restructure (no feature, no fix)             |
| `perf`     | a change that improves performance                                |
| `docs`     | documentation only                                                |
| `test`     | adding or fixing tests only                                       |
| `style`    | formatting/whitespace, no code behaviour change                   |
| `build`    | build system, bundler, or dependencies                            |
| `ci`       | CI/CD configuration                                               |
| `chore`    | routine maintenance (no src behaviour change)                     |
| `revert`   | reverts a previous commit                                         |
| `wip`      | work-in-progress (only on feature branches, never merged to main) |

## 3. Scopes

Pick the **most specific** scope that fits. The one list is in `commitlint.config.cjs`, and
`npm run check:scopes` fails if `pr-title.yml` drifts from it.

**Sides** — `backend`, `frontend`, `admin`

**Domains** — `auth`, `catalog`, `upload`, `transcoding`, `playback`, `history`, `browse`, `player`

**Admin modules** — `dashboard`, `titles`, `uploads`, `categories`, `home-rows`, `comments`, `viewers`, `admins`, `reports`, `jobs`, `audit-log`, `settings`

**Feature slices** — `api`, `service`, `repository`, `jobs`, `schemas`, `queries`, `mutations`, `hooks`, `components`, `lib`, `store`, `types`, `pages`

**Backend apps and data** — `worker`, `scheduler`, `prisma`, `contract`, `infra`

**Core (all three sides)** — `core`, `core-auth`, `core-config`, `core-database`, `core-error`, `core-http`, `core-logging`, `core-mail`, `core-navigation`, `core-network`, `core-query`, `core-queue`, `core-rbac`, `core-store`, `core-theme`

**Admin structure** — `entities`, `modules`, `layouts`

**Shared** — `shared`, `shared-components`, `shared-constants`, `shared-lib`, `shared-types`

**App shell** — `app`, `routing`, `proxy`, `providers`, `layout`

**Cross-cutting / tooling** — `ci`, `cd`, `deps`, `build`, `release`, `lint`, `format`, `test`, `e2e`, `docs`, `env`, `git`, `husky`, `eslint`, `tsconfig`, `tailwind`, `config`, `security`, `a11y`, `seo`, `perf`, `styles`

> Rule of thumb: touching one feature → use that feature's scope (`feat(playback): …`).
> Touching plumbing → `core-queue`, `core-http`, etc. Touching a whole side → `backend` or `frontend`.

## 4. Breaking changes

Add a footer:

```
feat(core-http): return a normalized error

BREAKING CHANGE: httpClient now rejects with ApiError, not the raw reply.
```

This bumps the **major** version in release tooling.

## 5. Reverts

```
revert: feat(player): resume from the last watched position

This reverts commit <sha>.
```

## 6. Examples (one per common type)

```
feat(player): add skip intro
fix(playback): refuse a signed link after it expires
refactor(transcoding): split the ladder into one job per rendition
perf(browse): render the home rows on the server
docs(app): document the (admin) route group guard
test(upload): cover a resumed upload after a dropped connection
build(deps): bump fastify to 5.12
ci(cd): add the contract drift check to the pipeline
chore(eslint): add the upload feature to the boundaries list
style(shared-components): run prettier on the button
```

---

## 7. Branch naming

```
<type>/<scope>-<short-description>
```

Examples: `feat/player-skip-intro`, `fix/playback-expired-link`, `chore/deps-bump-fastify`.
Long-lived: `main` (production), `develop` (integration).

## 8. Pull requests

- **Title** = a Conventional Commit (`type(scope): summary`). Enforced by the `PR Title` check.
- **Body** = the PR template auto-loads: Description · Root Cause · Reproduction · Changes ·
  **Screenshots/Recordings (required for UI)** · Testing · Checklist · Additional Comments.
- **Merge**: squash-merge, and make the squash commit title the PR title, so `main` history stays
  Conventional-Commit clean.
- **CI must pass**: `lint` → `format:check` → `check:scopes` → `typecheck` → `check:circular` → `test` → `build`, plus the contract drift check.

## 9. Versioning & changelog

- **SemVer** driven by commit types: `fix` → patch, `feat` → minor, `BREAKING CHANGE` → major.
- Generate `CHANGELOG.md` from history with conventional-changelog / release-please.

## 10. Code & file naming

| thing                                | convention                                                                         | example                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------- |
| folders (modules, slices)            | kebab-case                                                                         | `error-handling/`                                 |
| React components                     | PascalCase                                                                         | `FullPlayer.tsx`                                  |
| hooks                                | camelCase, `use` prefix                                                            | `useWatchProgress.ts`                             |
| backend route files                  | `<name>Routes.ts`                                                                  | `playbackRoutes.ts`                               |
| Zod schema modules                   | `<name>Schemas.ts`                                                                 | `videoSchemas.ts`                                 |
| Zustand stores                       | `<name>Store.ts`                                                                   | `playerStore.ts`                                  |
| query keys                           | `<name>Keys.ts`                                                                    | `videoKeys.ts`                                    |
| feature public API                   | one `index.ts` per feature                                                         | `features/player/index.ts`                        |
| admin module definition              | `<name>Module.ts`: routes, menu entry, icon and capability in one object           | `dashboardModule.ts`                              |
| query results in components          | `<thing>Query`                                                                     | `titlesQuery`                                     |
| types                                | `types/` folder per feature (and per `core/`, `shared/`, `app/` area)              | `player/types/models.ts`, `player/types/props.ts` |
| tests                                | co-located `__tests__/*.test.ts(x)` beside the code they test, on all three sides  | `httpClient.test.ts`                              |
| component props                      | `<Component>Props`, in `types/props.ts`                                            | `MiniPlayerProps`                                 |
| fixed-value constants                | `SCREAMING_SNAKE_CASE` + kind suffix (`_CLASS`, `_MS`, `_PX`, `_KEY`, `_ENDPOINT`) | `STALE_AFTER_MS`                                  |
| module-private values (not exported) | `_` prefix                                                                         | `_HEALTH_ENDPOINT`, `_send`                       |
| local event handlers                 | `handle<Event>`; props stay `on<Event>`                                            | `handlePointerDown` → `onPointerDown`             |
| booleans                             | `is` / `has` / `should` prefix                                                     | `isPlaying`, `hasBody`                            |

Names state their purpose: no `data`, `info`, `tmp`, `Layout`, `Props` on their own.

## 11. Names and comments

Code should read like plain sentences. A good name makes a comment unnecessary.

**Names**

- Use everyday words for what a thing _is_ or _does_, not how it is built: `loadEnv`, `signedLink`, `resumeAt`. Avoid `handle…`, `process…`, `…Manager`, `…Helper`, `…Data`, `…Info`, `do…`.
- Keep them short, usually one to three words. The folder and file already give context.
- Functions start with a verb. Values and types are nouns. Booleans read as questions.
- Use plain words a viewer or editor would use: film, episode, upload, quality, subtitle, watch list, resume. Never name our own code after library or protocol terms such as payload, handler, callback, adapter or manifest; those appear only where a library forces them.
- Short forms are banned by the linter: write `request`, `reply`, `error`, `index`, `options`, not `req`, `res`, `err`, `idx`, `opts`. Import Zod as `import * as zod from "zod"`.
- A file's name is the main thing it exports. One idea per file.
- Anything not exported from a file starts with `_`.
- Hard-coded values (literals, literal lists and maps, endpoint maps) are UPPER_SNAKE; a private one keeps the `_`.
- Helpers are `function` declarations, not arrow functions stored in variables.

**Types**

- Code files declare no types. Every `type`/`interface` lives in the area's `types/` folder: a few files grouped by meaning, never one file per type and never one file for everything.
- Component props, including small inline ones, are named and live in `types/props.ts`.
- Other features import types through the feature's `index.ts`.

**Comments**

- None. If code needs a comment, rename or split it until it does not.
- No commented-out code and no section banners.

**Junk**

- Delete code for response shapes the backend never sends, parameters nobody passes, and exports nobody imports.
- Before adding a helper, check whether `shared/`, `core/` or the feature that owns the data already has one.

**Core (frontend and admin)**

- Both apps keep the same core, in the shape of the House-Lannister frontend: `config`, `error-handling`, `http`, `network`, `query`, `store`, `theme`, `auth`. When you fix one of these files in one app, fix it in the other.
- `core/network` alone decides whether the browser is offline or the server is down. Never read `navigator.onLine` elsewhere.
- End a session only with `endSession("logout")` or `endSession("expired")`. Every tab follows.

**Server calls (frontend and admin)**

- Every request goes through `httpClient` from `@/core/http`: one Axios client, with its interceptors in `httpInterceptors.ts`. Never call `fetch`, `axios` or `httpClient` in a feature.
- Call the backend with `api` from `@/core/http`: `api.get("/admin/titles")`. The address, parameters, body and reply are typed from the generated contract. Never write a reply type by hand; use `DataOf<"/admin/titles">`.
- Use the field names the backend sends. Never rename a field in the app.
- On the backend, every route describes its reply with `dataReply`, `createdReply`, `pageReply` or `NOTHING_REPLY`, and answers with `sendData`, `sendCreated`, `sendPage` or `sendNothing` (`core/http/replies.ts`). Only fields named in the schema leave the server.

**Pages (admin)**

- A page never hand-writes loading, error or empty states. It passes the query to `QueryStateView`.
- Lists use the shared hooks for search, selection, sorting and paging (`shared/hooks`).
- Every form uses react-hook-form with a Zod schema.
- `shared/` holds no domain words. A domain piece that several modules need goes in `entities/`.

**Settings and shared parts (backend)**

- `.env` is read once, in `core/config/env.ts`. Import `env` where a setting is needed; never pass it as a parameter.
- The database, logger and mail are ready to import: `database`, `logger`, `sendMail`. Features are plain exported functions, not `create…(parts)` factories.
- A request goes `app/buildServer.ts` → `<name>Routes.ts` → `<name>Service.ts` → `<name>Repository.ts`. A new feature is one folder and one `server.register(…)` line.
- Tests replace an imported file with `vi.mock`, not with a parameter.

**Database (backend)**

- Only a feature's `<name>Repository.ts` file (and `core/database/`) imports the Prisma client. Routes call a service; a service calls a repository.

## 12. What is enforced, and where

| Rule                                                    | Where                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Commit message format                                   | `.husky/commit-msg` → commitlint (local, on commit)                             |
| PR title format                                         | `.github/workflows/pr-title.yml` (GitHub)                                       |
| Commit scopes and PR scopes are the same list           | `npm run check:scopes`                                                          |
| PR body sections                                        | `.github/pull_request_template.md`                                              |
| No god files (≤300 lines)                               | `npm run lint` → `max-lines`                                                    |
| Import layering + feature front door                    | `npm run lint` → `eslint-plugin-boundaries`                                     |
| No import cycles                                        | `npm run lint` (`import/no-cycle`) + `npm run check:circular` (madge)           |
| Types only in `types/`                                  | `npm run lint` → `no-restricted-syntax`                                         |
| `_` prefix for names that are not exported              | `npm run lint` → `no-restricted-syntax`                                         |
| No cast replies                                         | `npm run lint` → `no-restricted-syntax`                                         |
| Banned short names, minimum name length                 | `npm run lint` → `id-denylist`, `id-length`                                     |
| Only `repository/` touches the database                 | `npm run lint` → `no-restricted-imports` (backend)                              |
| No Redux, motion or icon/component libraries            | `npm run lint` → `no-restricted-imports` (frontend)                             |
| No Redux or icon/component libraries                    | `npm run lint` → `no-restricted-imports` (admin)                                |
| Admin pages show query state through `QueryStateView`   | `npm run lint` → `no-restricted-syntax` on `<thing>Query.isPending` and similar |
| An admin module imports no other module                 | `npm run lint` → `eslint-plugin-boundaries`                                     |
| A component file exports only components                | `npm run lint` → `react-refresh/only-export-components` (admin)                 |
| Tailwind classes are canonical, no duplicates/conflicts | `npm run lint` → `eslint-plugin-better-tailwindcss` (frontend, admin)           |
| Formatting                                              | `npm run format:check` → Prettier                                               |
| Types, build                                            | `npm run typecheck`, `npm run build`                                            |
| Frontend types match the backend API                    | CI `contract-drift` job                                                         |

Reviewed by people, not by the linter: UPPER_SNAKE for hard-coded values, named endpoints, no comments
(the linter only warns), and the naming advice in section 11.

## 13. Architecture boundaries

Imports only point downwards. A feature is imported only through its `index.ts`.

**Backend** (`backend/src`)

```
app       →  features, core, shared
features  →  features (via index.ts), core, shared
core      →  core, shared
shared    →  shared
```

**Frontend** (`frontend/src`)

```
app       →  features, core, shared, contract
features  →  features (via index.ts), core, shared, contract
core      →  core, shared, contract
shared    →  shared, core, contract
contract  →  contract
```

**Admin** (`admin/src`)

```
app       →  layouts, modules, entities, core, shared
layouts   →  core, shared
modules   →  its own module only, entities (via index.ts), core, shared
entities  →  entities (via index.ts), core, shared
core      →  core, shared, contract
shared    →  shared, core
contract  →  contract
```

No side imports another side's files. The viewer app and the admin console are separate apps; the
only thing they share with the backend is the generated API types in `frontend/src/contract/` and
`admin/src/contract/`. Never edit those by hand: run `npm --prefix backend run contract`.

When you add a feature folder nothing needs registering: `features/*` is matched by pattern. When you
add a new top-level area, add it to `boundaries/elements` in `eslint.config.mjs`.
