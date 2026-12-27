<!--
Title MUST be a Conventional Commit:  type(scope): summary
e.g.  feat(player): resume from the last watched position
-->

## Description

<!-- What does this PR do, in one or two lines? -->

## Root Cause

<!-- For a fix: what was actually wrong? Remove this section for a pure feature. -->

## Reproduction

<!-- For a fix: numbered steps to reproduce the old behaviour. Remove for a feature. -->

1.
2.
3.

## Changes

<!-- Bullet the concrete changes. Call out contract/API changes and migrations. -->

-

## Screenshots / Recordings

<!-- REQUIRED for any UI change. Before / After. Drag images or paste a recording. -->

## Testing

<!-- How you verified this: unit/integration/e2e added, manual steps. -->

-

## Checklist

- [ ] PR title is a Conventional Commit (`type(scope): …`)
- [ ] `npm run lint` passes from the repo root (boundaries + no god files)
- [ ] `npm run check:circular` passes (no new cycles)
- [ ] `npm run typecheck` and `npm run build` pass
- [ ] Tests added or updated for the change
- [ ] API change: contract regenerated and committed
- [ ] Screenshots attached for any UI change
- [ ] No secrets, tokens, or PII in code or logs

## Additional Comments

<!-- Anything reviewers should know. Write N/A if none. -->

N/A
