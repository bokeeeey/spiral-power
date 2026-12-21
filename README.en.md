# spiral-power

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bokeeeey/spiral-power" alt="License: MIT"></a>
  <a href="https://github.com/bokeeeey/spiral-power/stargazers"><img src="https://img.shields.io/github/stars/bokeeeey/spiral-power?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/bokeeeey/spiral-power/commits/main"><img src="https://img.shields.io/github/last-commit/bokeeeey/spiral-power" alt="Last commit"></a>
  <img src="https://hits.sh/github.com/bokeeeey/spiral-power.svg?label=visitors" alt="Visitors">
</p>

<p align="center">
  <a href="README.md">🇰🇷 한국어</a> · <b>🇺🇸 English</b> · <a href="README.zh-CN.md">🇨🇳 简体中文</a> · <a href="README.ja.md">🇯🇵 日本語</a>
</p>

> Agent skills I use every day at work. They check what AI generates before it ships.

<p align="center">
  <img src="assets/core-drill.webp" alt="A small drill glowing on an open palm" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. All rights belong to their respective owners.</sub>
</p>

This page is a translation of the Korean README as of 2026-12-21. If the two differ, the Korean version is correct. The skills themselves are written in Korean and produce their reports in Korean.

## Skills

| Name | Description |
|---|---|
| `skills/ko-copy` | Removes translationese and machine-sounding phrasing from AI-generated Korean and turns it into natural Korean. It first looks up how real Korean services word the same situation, then drafts the copy and checks it with a spelling and translationese linter and a meaning comparison. |
| `skills/merge-review` | Reviews a PR before it is merged. It looks for defects through an adversarial review, checks for AI slop (unnecessary code, over-building) and drift (mismatch with the source-of-truth documents or existing behavior), verifies each finding separately, and puts the result in a single report. |
| `skills/adversarial-review` | Has a reviewer argue against a decision, plan or piece of copy. The reviewer does not know the author's conclusion. Each claim is checked against the evidence separately, and the result is one of adopt, revise or reject. |
| `agents/review-reader.md` | The reviewer agent that the two review skills share. It only reads files and never edits them. |

## Install (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
The agent definition takes effect from the next new session. The `review-reader` agent needs Claude Code v2.1.271 or later. On earlier versions the reviewer also receives the project's CLAUDE.md.

## Usage

Ask for one of these in a Claude Code session and the matching skill runs. Each skill also responds to the Korean phrases listed in the Korean README.

| Skill | Example request |
|---|---|
| `ko-copy` | "Review this Korean copy", "Korean UX writing" |
| `merge-review` | "merge-review 123", "pre-merge review" |
| `adversarial-review` | "Attack this plan", "red-team this" |

## Per-project settings

These skills contain no rules for any particular project. Content that differs by project, such as tone of voice, copy rules and review settings, lives in a folder named after the git origin as `owner-repo`.

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (blank templates: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (blank templates: skills/merge-review/templates/)
```
Worktrees of the same repository use the same folder, so the settings of different projects do not mix. These folders collect context about your company or service, so keep them private and do not upload them to a public repository.

## References

- Among the spelling and translationese patterns in the ko-copy templates, `kn-*` comes from douinc/agent-skills (MIT) and `hg-*` from kwakseongjae/oh-my-design (MIT). The license texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- adversarial-review is a new skill written with reference to ideas from doubt-driven-development in addyosmani/agent-skills, chaseai-yt/claudex-loop, raddue/crucible and sangrokjung/claude-forge.

## License

MIT
