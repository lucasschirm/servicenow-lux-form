# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Claude-specific notes only. Shared project guidance is in `AGENTS.md`, imported by the root `CLAUDE.md`.

## Skills

Skills are copied into `.claude/skills` by `pnpm install`. If they are missing (e.g. a fresh worktree), install first.

| Skill | When to invoke |
| ----- | -------------- |
| `aiux-build` | **All app work**: extension pages, view pages, lifecycle modules, widgets, server scripts, `AIUXElement` patterns, loaders, deploy pipeline |
| `ui-discovery` | **Before any UI code**: checks reusable packaged platform components |
| `responsive-design` | Before writing any HTML or CSS |
| `accessibility` | Every UI build or edit |
| `internationalization` | Any user-visible string, date, number or sort |
| `localization` | Locale-specific formatting or RTL |
| `motion` | Any animation or transition |

## Lint hook

A `PostToolUse` hook (`.claude/hooks/lint-changed.mjs`) runs ESLint on changed `.js`/`.mjs` files after every Edit, Write or Bash call and feeds errors back. It silently does nothing when `node_modules` is missing, so no output is not proof that lint passed; run `pnpm lint`.
