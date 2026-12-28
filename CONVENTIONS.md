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

**Core (all three sides)** — `core`, `core-auth`, `core-config`, `core-database`, `core-error`, `core-http`, `core-logging`, `core-mail`, `core-navigation`, `core-network`, `core-query`, `core-queue`, `core-rbac`, `core-storage`, `core-theme`, `core-validation`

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
