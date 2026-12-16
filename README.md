# spiral-power

> 제가 매일 실무에서 쓰는 에이전트 스킬입니다. AI가 만든 코드와 글을 사람이 보기 전에 한 번 더 걸러 냅니다.

<p align="center">
  <img src="assets/core-drill.webp" alt="손바닥 위에서 빛나는 작은 드릴" width="480"><br>
  <sub>Image: <i>Tengen Toppa Gurren Lagann</i> © GAINAX · Kazuki Nakashima. 저작권은 각 권리자에게 있습니다.</sub>
</p>

Agent skills I use every day — a second pass on what AI writes, before a person reads it. Written in Korean.

## 들어 있는 것

| 이름 | 하는 일 |
|---|---|
| `skills/ko-copy` | 한국어 제품 문구를 쓰고 검수한다. 같은 순간의 한국 서비스 레퍼런스 → 프로젝트 기준(원칙 체크리스트 · 자리별 말투 · 쓰지 않는 말)으로 초안 → 맞춤법 · 번역투 검사기 → 뜻 대조 → 산문이면 윤문 → 승인 표 |
| `skills/merge-review` | PR · 브랜치를 머지하기 전에 리뷰한다. 읽기 전용 렌즈(적대적 · 동등성 · 문구 · 화면)로 찾고, 비대칭 검증과 과잉 심판을 거쳐 보고서 하나를 낸다 |
| `skills/adversarial-review` | 결정 · 계획 · 설계안 · 문구를 새 컨텍스트의 리뷰어가 공격하게 하고, 결론을 숨긴 브리프 · 검증자 · 과잉 거르기로 판정(채택 · 수정 · 기각 · 판단 불가)을 낸다 |
| `agents/review-reader.md` | 두 리뷰 스킬이 쓰는 읽기 전용 리뷰어 정의(opus) |

## 설치 (Claude Code)

```sh
git clone https://github.com/bokeeeey/spiral-power.git
cd spiral-power
for s in skills/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
ln -s "$PWD/agents/review-reader.md" ~/.claude/agents/
```
에이전트 정의는 **새 세션**부터 읽힌다.

## 프로젝트별 기준은 따로 둔다

스킬 본문은 어느 프로젝트도 가정하지 않는다. 프로젝트마다 기준 · 프로필을 git origin의 `owner-repo` 이름 폴더에 둔다.

```
~/.claude/ko-copy/<owner>-<repo>/       rules.md · moments.md · patterns.json   (빈 틀: skills/ko-copy/templates/)
~/.claude/merge-review/<owner>-<repo>/  profile.md · declined.md · runs/        (빈 틀: skills/merge-review/templates/)
```
워크트리가 몇 개든 같은 폴더를 쓰고, 다른 프로젝트 맥락과 섞이지 않는다. 이 폴더에는 회사 · 서비스 정보가 쌓이니 공개 저장소에 넣지 말고
따로(비공개) 관리한다.

## 빌려 온 것

- ko-copy 템플릿의 `kn-*` 패턴 — douinc/agent-skills (MIT), `hg-*` 패턴 — kwakseongjae/oh-my-design (MIT). [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- adversarial-review의 장치 — agent-skills doubt-driven-development, chaseai-yt/claudex-loop, raddue/crucible, sangrokjung/claude-forge의 생각을 출처와 함께 다시 썼다.

## License

MIT
