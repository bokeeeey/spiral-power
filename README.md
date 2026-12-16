# spiral-power

> 제가 매일 실무에서 쓰는 에이전트 스킬입니다. AI가 만든 코드와 글을 내보내기 전에 검토합니다.

<p align="center">
  <img src="assets/core-drill.webp" alt="손바닥 위에서 빛나는 작은 드릴" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. 저작권은 각 권리자에게 있습니다.</sub>
</p>

Agent skills I use every day — they review what AI writes before it ships. Written in Korean.

## 들어 있는 스킬

| 이름 | 하는 일 |
|---|---|
| `skills/ko-copy` | 한국어 제품 문구를 쓰고 검수하는 스킬입니다. 같은 상황에서 다른 한국 서비스가 쓴 문구를 먼저 찾아보고 프로젝트 기준에 맞춰 초안을 쓴 뒤 맞춤법과 번역투를 검사합니다. |
| `skills/merge-review` | PR을 머지하기 전에 리뷰하는 스킬입니다. 리뷰어 여럿이 서로 다른 관점으로 문제를 찾으면 그 문제가 맞는지 따로 확인해 보고서 한 장으로 정리합니다. |
| `skills/adversarial-review` | 결정이나 계획, 문구를 리뷰어가 반박해 보게 하는 스킬입니다. 리뷰어는 작성자의 결론을 모른 채 반박하며 그 반박이 근거와 맞는지 따로 확인해 채택 · 수정 · 기각을 가립니다. |
| `agents/review-reader.md` | 두 리뷰 스킬이 함께 쓰는 리뷰어 에이전트로, 파일을 읽기만 하고 고치지 않습니다. |

## 설치 (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
에이전트 정의는 새 세션부터 적용됩니다.

## 프로젝트별 기준 두기

스킬에는 특정 프로젝트의 규칙이 들어 있지 않습니다. 말투 규칙이나 리뷰 설정처럼 프로젝트마다 다른 내용은 git origin의 `owner-repo` 이름으로 만든 폴더에 둡니다.

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (빈 틀: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (빈 틀: skills/merge-review/templates/)
```
같은 저장소라면 워크트리를 여러 개 만들어도 같은 폴더를 쓰니 다른 프로젝트의 기준과 섞일 일이 없습니다. 이 폴더에는 회사나 서비스 정보가 쌓이므로
공개 저장소에 올리지 말고 비공개로 관리하세요.

## 참고한 것

- ko-copy 템플릿에 든 맞춤법 · 번역투 패턴 가운데 `kn-*`는 douinc/agent-skills(MIT)에서, `hg-*`는 kwakseongjae/oh-my-design(MIT)에서 가져왔습니다. 라이선스 원문은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 있습니다.
- adversarial-review는 addyosmani/agent-skills의 doubt-driven-development와 chaseai-yt/claudex-loop, raddue/crucible, sangrokjung/claude-forge의 아이디어를 참고해 새로 쓴 것입니다.

## License

MIT
