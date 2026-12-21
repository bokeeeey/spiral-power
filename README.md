# spiral-power

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bokeeeey/spiral-power" alt="License: MIT"></a>
  <a href="https://github.com/bokeeeey/spiral-power/stargazers"><img src="https://img.shields.io/github/stars/bokeeeey/spiral-power?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/bokeeeey/spiral-power/commits/main"><img src="https://img.shields.io/github/last-commit/bokeeeey/spiral-power" alt="Last commit"></a>
  <img src="https://hits.sh/github.com/bokeeeey/spiral-power.svg?label=visitors" alt="Visitors">
</p>

<p align="center">
  <b>🇰🇷 한국어</b> · <a href="README.en.md">🇺🇸 English</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a> · <a href="README.ja.md">🇯🇵 日本語</a>
</p>

> 제가 매일 실무에서 사용하는 에이전트 스킬입니다. AI가 생성한 결과물을 내보내기 전에 검수합니다.

<p align="center">
  <img src="assets/core-drill.webp" alt="손바닥 위에서 빛나는 작은 드릴" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. 저작권은 각 권리자에게 있습니다.</sub>
</p>

## 포함된 스킬

| 이름 | 설명 |
|---|---|
| `skills/ko-copy` | AI가 생성한 한국어 문장에서 번역투와 기계적인 표현을 제거하고, 자연스러운 한국어 문장으로 다듬는 스킬입니다. 실제 한국어 서비스의 문구를 먼저 리서치한 뒤 초안을 작성하고, 맞춤법 · 번역투 검사와 의미 대조를 거쳐 검수합니다. |
| `skills/merge-review` | PR을 머지하기 전에 리뷰하는 스킬입니다. 적대적 검토로 결함을 찾고 AI slop(불필요한 코드 · 과잉 구현)과 드리프트(정본 문서 · 기존 동작과의 불일치)가 발생했는지 점검한 뒤, 각 지적이 타당한지 별도로 검증하여 하나의 보고서로 정리합니다. |
| `skills/adversarial-review` | 결정 · 계획 · 문구를 리뷰어가 반박하도록 하는 스킬입니다. 리뷰어는 작성자의 결론을 모르는 상태에서 반박하며, 각 주장이 근거와 일치하는지 별도로 검토하여 채택 · 수정 · 기각을 결정합니다. |
| `agents/review-reader.md` | 두 리뷰 스킬이 공유하는 리뷰어 에이전트로, 파일을 읽기만 하고 수정하지 않습니다. |

## 설치 (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
에이전트 정의는 새 세션부터 적용됩니다. `review-reader` 에이전트는 Claude Code v2.1.271 이상에서 정상적으로 동작합니다. 이전 버전에서는 프로젝트의 CLAUDE.md가 리뷰어에게 함께 전달됩니다.

## 사용 방법

Claude Code 세션에서 아래와 같이 요청하면 해당 스킬이 실행됩니다.

| 스킬 | 요청 예시 |
|---|---|
| `ko-copy` | "이 화면의 문구를 검수해 줘", "카피 검토" |
| `merge-review` | "merge-review 123", "PR 머지 전 리뷰" |
| `adversarial-review` | "이 계획을 적대적 검토해 줘", "반론 검토" |

## 프로젝트별 설정

이 스킬의 구성에는 특정 프로젝트의 규칙이 포함되어 있지 않습니다. 톤앤매너 · 카피 규칙이나 리뷰 설정처럼 프로젝트마다 다른 내용은 git origin의 `owner-repo` 이름으로 폴더를 생성해 관리합니다.

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (빈 틀: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (빈 틀: skills/merge-review/templates/)
```
동일한 저장소라면 워크트리를 여러 개 생성해도 동일한 폴더를 사용하므로 다른 프로젝트의 설정과 섞이지 않습니다. 해당 폴더에는 회사 혹은 서비스의 맥락이
누적되므로, 공개 저장소에 업로드하는 것을 지양하고 비공개로 관리하시길 권장드립니다.

## 참고 자료

- ko-copy 템플릿에 포함된 맞춤법 · 번역투 패턴 가운데 `kn-*`는 douinc/agent-skills(MIT)에서, `hg-*`는 kwakseongjae/oh-my-design(MIT)에서 가져왔습니다. 라이선스 원문은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 있습니다.
- adversarial-review는 addyosmani/agent-skills의 doubt-driven-development와 chaseai-yt/claudex-loop, raddue/crucible, sangrokjung/claude-forge의 아이디어를 참고하여 새로 작성한 스킬입니다.

## License

MIT
