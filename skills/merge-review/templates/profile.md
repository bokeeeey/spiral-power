---
profile_version: 1
repo: <owner>/<repo>
canon:                                   # 경로와 절만 적는다. 내용은 옮기지 않는다. 경로는 REPO_ROOT 기준이다
  entry:
    - AGENTS.md                          # 또는 CLAUDE.md — 저장소 규칙의 입구
    - CONTRIBUTING.md                    # 커밋 · PR 제목 형식(log.txt와 대조한다)
  review_items: "docs/<검증 문서>.md#<절>"   # 체커가 아니라 리뷰가 판정하는 항목(없으면 삭제한다)
  by_path:                               # 변경된 파일 glob과 추가로 읽을 정본
    "src/server/**": [docs/backend.md]
    "src/**/*.tsx": [docs/frontend.md, docs/design-system.md]
  adr_dir: docs/adr/
  specs_dir: docs/specs/
  locate: []                             # 변경된 영역의 결정 기록 · 인계 문서를 찾는 색인 파일
local_rules: <REPO_ROOT 밖에 있는 개인 규칙 파일의 절대경로. 없으면 이 항목을 삭제한다>
memory_dir: <에이전트 메모리 폴더의 절대경로. 없으면 이 항목을 삭제한다>
owner_standards: []                      # memory_dir 안에서 소유자의 리뷰 선호를 기록한 파일 이름
main_agent_notes: []                     # 주 에이전트만 읽는 실행 메모(리뷰어에게 전달하지 않는다)
legacy:
  path: <옛 구현 저장소 경로. 없으면 legacy 항목을 삭제한다>
  role: behavior-only                    # 동작만 참고하고 UI는 복사하지 않는다. 차이는 질문으로 남긴다
gates:
  source: "docs/<검증 문서>.md#<명령 표 절>"   # 명령 문자열은 실행 직전에 이 표에서 읽는다
  allow: []                              # 그 표의 행 이름 가운데 DB · 배포 · 공유 자원을 변경하지 않는다고 확인한 것만
  local_form:
    run: "<패키지 매니저> -C <REPO_ROOT> <script>"
    single_test: "<테스트 파일 하나만 실행하는 형식>"
  deny: []                               # 어떤 이유로도 실행하지 않을 명령(문장으로 적는다)
  stop_if_log_head: "<root 스크립트가 실행됐음을 알리는 로그 첫 줄>"
high_risk: []                            # 돈 · 인증 · 데이터 · 마이그레이션 · 배포 설정 경로 glob
copy:
  rules: []                              # 문구 규칙 파일(path#절) — ko-copy 기준을 사용하면 그 rules.md 절대경로도 적는다
  references: []                         # 동일한 상황의 레퍼런스 색인(ko-copy moments.md 등)
  client_banned: []                      # 고객 화면에 노출되면 안 되는 단어
  client_banned_source: ""
browser:
  how: "<로그인된 브라우저로 여는 방법>"
  never: "결제 · 메일 보내기 · 쓰기 버튼 · 자격 증명 입력"
  provoke: "첫 쓰기 전에 거절되는 실패만"
  evidence: "docs/<검증 문서>.md#<화면 증거 절>"
  env_notes: []
deploy_facts: ""
never_read: [".env*", "*.pem", "*.key"]
report_columns: ""                       # 보고서 '확인 결과'에 사용할 항목(정본 절). 없으면 확인함 / 확인 못 함을 사용한다
---
메모
- 값은 경로 · 명령 형식 · 이 기기에만 있는 사실만 적는다. 규칙 문장은 저장소 정본에서 관리하고 `path#절`로 가리킨다.
