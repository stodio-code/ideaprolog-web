# Project skill sources

Installed on 2026-11-23 from pinned GitHub archives. Skill contents and supporting assets are copied unchanged from upstream.

Taste's repository-level license is preserved in [TASTE-LICENSE](TASTE-LICENSE). Vercel's skill declares the MIT license in its frontmatter.

| Local directory | Upstream | Source path | Commit |
| --- | --- | --- | --- |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `skills/taste-skill` | `6c0b5c78f5d31776e2210305abaa210cdc0030bf` |
| `vercel-react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `skills/react-best-practices` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) | `skills/frontend-design` | `e4bb5d960d87126ff3b3a8af1a104b7db67560ba` |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `skills/web-design-guidelines` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` |
| `playwright-cli` | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | `skills/playwright-cli` | `bca79d3697a752a0b7fbfaeb09bcff18b9dab0a2` |

Playwright CLI (installed 2026-12-01) is Apache-2.0; the upstream repository license is copied to `playwright-cli/LICENSE.txt`. The CLI is installed globally as `@playwright/cli@0.1.25` (`playwright-cli` on PATH); the fallback `npx --no-install playwright cli <command>` also works with Playwright 1.59+. Browser output goes to `.playwright-cli/`, which is gitignored.

Anthropic's license is included in `frontend-design/LICENSE.txt`. Web Design Guidelines includes its upstream-pinned audit checklist in `web-design-guidelines/references/command.md`; use this local snapshot for reviews, as instructed by the skill.

The Vercel skill covers both React and Next.js; there is no separate Next.js skill in this repository at the pinned revision.

Claude Code discovers the directories here. Codex discovers the relative symlinks in `../../.agents/skills/`, which resolve to these same directories. Directory names match the skills' frontmatter names, including Taste's fallback hook paths.

To update, replace the contents of the relevant directory with the complete upstream skill (including scripts, references, rules, and assets), preserve the symlink, and record the new commit here. Retain upstream license and attribution files supplied inside the skill directories.

Discovery references: [Codex skills](https://developers.openai.com/codex/skills/) and [Claude Code skills](https://code.claude.com/docs/en/skills).
