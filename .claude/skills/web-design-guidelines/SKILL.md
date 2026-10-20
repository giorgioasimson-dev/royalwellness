---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.0.0"
  argument-hint: <file-or-pattern>
---

<!--
Lokaal aangepast voor Royal Wellness Lounge op 20 oktober 2026: de skill leest een vaste lokale kopie
(guidelines.md) in plaats van bij elk gebruik de richtlijnen van internet op te halen.
Origineel: vercel-labs/agent-skills, skills/web-design-guidelines/SKILL.md.
Let op: `npx skills update` kan dit bestand overschrijven met de online versie. Niet doen zonder akkoord.
-->

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the rules from `guidelines.md` in this skill's folder
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in `guidelines.md`
4. Output findings in the terse `file:line` format

## Guidelines Source

The rules are a fixed local copy: `guidelines.md`, next to this file. Its header records the source URL and the date it was fetched.

Do **not** fetch anything from the internet for this skill (no WebFetch, curl or similar), and do not refresh `guidelines.md` unless the user explicitly asks for it.

## Project precedence

`AGENTS.md` and the files in `docs/` take precedence over these guidelines. In particular, this is a Dutch-language site: follow Dutch conventions for capitalisation (sentence case, not Title Case) and quotation marks, and the project's own copy rules.

## Usage

When a user provides a file or pattern argument:
1. Read `guidelines.md`
2. Read the specified files
3. Apply all rules from `guidelines.md`
4. Output findings using the format specified in `guidelines.md`

If no files specified, ask the user which files to review.
