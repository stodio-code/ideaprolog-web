<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Required skills for website UI work

Whenever building, redesigning, restyling, polishing, or reviewing the website UI, or auditing visual design, mobile responsiveness, accessibility, or web performance, read and apply all four skills before making changes or reporting findings:

- [Taste Skill](.claude/skills/design-taste-frontend/SKILL.md): visual direction, layout, typography, responsive design, interactions, and visual quality checks.
- [Vercel React & Next.js Best Practices](.claude/skills/vercel-react-best-practices/SKILL.md): React/Next.js component structure, rendering, data fetching, bundle size, and performance. Read the relevant supporting rules in its `rules/` directory as needed.
- [Anthropic Frontend Design](.claude/skills/frontend-design/SKILL.md): intentional visual identity, typography, layout, mobile responsiveness, and visual self-critique.
- [Vercel Web Design Guidelines](.claude/skills/web-design-guidelines/SKILL.md): audit accessibility, focus, touch interactions, safe areas, responsive layout, images, animation, and web performance. Read its bundled [guidelines](.claude/skills/web-design-guidelines/references/command.md) before each review; the rules are available locally and do not require a network fetch.

Apply these skills together: Taste and Anthropic guide presentation; React best practices guide implementation and performance; Web Design Guidelines provide the audit checklist. For mobile audits, check narrow viewports, overflow, readable text, touch targets, focus, and safe areas. For performance audits, inspect rendering, data fetching, bundle size, images, fonts, and motion; distinguish measured results from code-based findings. Report actionable findings with file and line references, and state any checks that could not be run. An audit request alone does not require a redesign.

Respect explicit user requirements and the existing project context. If stylistic advice conflicts, follow the user's brief and established design system, applying the relevant guidance consistently rather than combining incompatible defaults. For version-specific Next.js APIs, read the installed documentation described above; it takes precedence over generic examples in the skills.

The complete upstream skills live in `.claude/skills/` for Claude Code. `.agents/skills/` contains relative symlinks to the same directories for Codex discovery. Keep these links intact and update the shared source rather than maintaining duplicate copies. See [skill sources](.claude/skills/SOURCES.md) for upstream repositories and pinned revisions.
