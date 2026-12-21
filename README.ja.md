# spiral-power

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bokeeeey/spiral-power" alt="License: MIT"></a>
  <a href="https://github.com/bokeeeey/spiral-power/stargazers"><img src="https://img.shields.io/github/stars/bokeeeey/spiral-power?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/bokeeeey/spiral-power/commits/main"><img src="https://img.shields.io/github/last-commit/bokeeeey/spiral-power" alt="Last commit"></a>
  <img src="https://hits.sh/github.com/bokeeeey/spiral-power.svg?label=visitors" alt="Visitors">
</p>

<p align="center">
  <a href="README.md">🇰🇷 한국어</a> · <a href="README.en.md">🇺🇸 English</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a> · <b>🇯🇵 日本語</b>
</p>

> 私が毎日の実務で使用しているエージェントスキルです。AIが生成した成果物を、外に出す前に検収します。

<p align="center">
  <img src="assets/core-drill.webp" alt="手のひらの上で光る小さなドリル" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. 著作権は各権利者に帰属します。</sub>
</p>

このページは2026-12-21時点の韓国語READMEを翻訳したものです。内容が異なる場合は韓国語版が正しい内容です。スキル本体は韓国語で書かれており、レポートも韓国語で出力されます。

## 含まれるスキル

| 名前 | 説明 |
|---|---|
| `skills/ko-copy` | AIが生成した韓国語の文章から翻訳調や機械的な表現を取り除き、自然な韓国語の文章に整えるスキルです。実際の韓国語サービスの文言を先に調査してから下書きを作成し、正書法・翻訳調の検査と意味の照合を経て検収します。 |
| `skills/merge-review` | PRをマージする前にレビューするスキルです。敵対的レビューで欠陥を探し、AI slop(不要なコード・過剰な実装)とドリフト(正本ドキュメントや既存の動作との不一致)が発生していないかを点検したうえで、各指摘が妥当かどうかを別途検証し、1つのレポートにまとめます。 |
| `skills/adversarial-review` | 決定・計画・文言に対してレビュアーに反論させるスキルです。レビュアーは作成者の結論を知らない状態で反論し、各主張が根拠と一致するかどうかを別途検討して、採用・修正・棄却を決定します。 |
| `agents/review-reader.md` | 2つのレビュースキルが共有するレビュアーエージェントです。ファイルを読むだけで、修正はしません。 |

## インストール (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
エージェント定義は新しいセッションから適用されます。`review-reader`エージェントはClaude Code v2.1.271以降で正しく動作します。それより前のバージョンでは、プロジェクトのCLAUDE.mdもレビュアーに渡されます。

## 使い方

Claude Codeのセッションで次のように依頼すると、該当するスキルが実行されます。各スキルは韓国語と英語の依頼に反応します。

| スキル | 依頼の例 |
|---|---|
| `ko-copy` | "Review this Korean copy", "문구 검수" |
| `merge-review` | "merge-review 123", "pre-merge review" |
| `adversarial-review` | "Attack this plan", "적대적 검토" |

## プロジェクト別の設定

このスキルの構成には、特定のプロジェクトのルールは含まれていません。トーン&マナーやコピーのルール、レビュー設定のようにプロジェクトごとに異なる内容は、git originの`owner-repo`という名前のフォルダを作成して管理します。

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (空のテンプレート: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (空のテンプレート: skills/merge-review/templates/)
```
同じリポジトリであれば、ワークツリーを複数作成しても同じフォルダを使用するため、他のプロジェクトの設定と混ざりません。このフォルダには会社やサービスの文脈が蓄積されるため、公開リポジトリにはアップロードせず、非公開で管理することを推奨します。

## 参考資料

- ko-copyのテンプレートに含まれる正書法・翻訳調のパターンのうち、`kn-*`はdouinc/agent-skills(MIT)から、`hg-*`はkwakseongjae/oh-my-design(MIT)から取得しました。ライセンスの原文は[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)にあります。
- adversarial-reviewは、addyosmani/agent-skillsのdoubt-driven-development、chaseai-yt/claudex-loop、raddue/crucible、sangrokjung/claude-forgeのアイデアを参考にして新たに作成したスキルです。

## License

MIT
