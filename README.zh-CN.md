# spiral-power

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bokeeeey/spiral-power" alt="License: MIT"></a>
  <a href="https://github.com/bokeeeey/spiral-power/stargazers"><img src="https://img.shields.io/github/stars/bokeeeey/spiral-power?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/bokeeeey/spiral-power/commits/main"><img src="https://img.shields.io/github/last-commit/bokeeeey/spiral-power" alt="Last commit"></a>
  <img src="https://hits.sh/github.com/bokeeeey/spiral-power.svg?label=visitors" alt="Visitors">
</p>

<p align="center">
  <a href="README.md">🇰🇷 한국어</a> · <a href="README.en.md">🇺🇸 English</a> · <b>🇨🇳 简体中文</b> · <a href="README.ja.md">🇯🇵 日本語</a>
</p>

> 这是我每天在实际工作中使用的智能体技能。在 AI 生成的成果交付之前，先对其进行检查。

<p align="center">
  <img src="assets/core-drill.webp" alt="在手掌上发光的小钻头" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. 著作权归各权利人所有。</sub>
</p>

本页面译自 2026-12-21 的韩文 README。如果内容不一致，以韩文版为准。技能本身用韩文编写，报告也以韩文输出。

## 包含的技能

| 名称 | 说明 |
|---|---|
| `skills/ko-copy` | 去除 AI 生成的韩文中的翻译腔和机械化表达，将其整理为自然的韩文。先调查真实韩文服务中的文案，再撰写草稿，然后通过拼写与翻译腔检查以及语义比对完成检查。 |
| `skills/merge-review` | 在合并 PR 之前进行评审的技能。通过对抗性评审查找缺陷，检查是否出现 AI slop（不必要的代码、过度实现）和漂移（与权威文档或现有行为不一致），再单独验证每条意见是否成立，最后整理为一份报告。 |
| `skills/adversarial-review` | 让评审者对决策、计划或文案提出反驳的技能。评审者在不知道作者结论的情况下进行反驳，并单独核对每项主张是否与依据一致，最终决定采纳、修改或驳回。 |
| `agents/review-reader.md` | 两个评审技能共用的评审智能体。它只读取文件，不做任何修改。 |

## 安装 (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
智能体定义从新的会话开始生效。`review-reader` 智能体需要 Claude Code v2.1.271 或更高版本才能正常运行。在更早的版本中，项目的 CLAUDE.md 也会一并传给评审者。

## 使用方法

在 Claude Code 会话中按如下方式提出请求，即可运行对应的技能。各技能可响应韩文和英文请求。

| 技能 | 请求示例 |
|---|---|
| `ko-copy` | "Review this Korean copy", "문구 검수" |
| `merge-review` | "merge-review 123", "pre-merge review" |
| `adversarial-review` | "Attack this plan", "적대적 검토" |

## 按项目配置

这些技能不包含任何特定项目的规则。语气风格、文案规则、评审设置等因项目而异的内容，存放在以 git origin 的 `owner-repo` 命名的文件夹中进行管理。

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (空模板: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (空模板: skills/merge-review/templates/)
```
同一个仓库即使创建多个工作树，也使用同一个文件夹，因此不会与其他项目的配置混在一起。该文件夹会积累公司或服务的相关信息，建议不要上传到公开仓库，而是以非公开方式管理。

## 参考资料

- ko-copy 模板中包含的拼写与翻译腔规则里，`kn-*` 来自 douinc/agent-skills（MIT），`hg-*` 来自 kwakseongjae/oh-my-design（MIT）。许可证原文见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- adversarial-review 是参考 addyosmani/agent-skills 的 doubt-driven-development 以及 chaseai-yt/claudex-loop、raddue/crucible、sangrokjung/claude-forge 的思路后新编写的技能。

## License

MIT
