# Avatar World V1

7-9세 아이용 Avatar World 스타일 PWA — 캐릭터 꾸미기 + 집 1개 + 인터랙티브 오브젝트 5개 + 한국 문화 콘텐츠 + 오프라인 + GitHub Pages 배포.

## Implementation plan

전체 구현 계획: `~/.claude/plans/enumerated-humming-yeti.md`
디자인 컨텍스트: `~/.gstack/projects/avatar/MACPRO-unknown-design-20260518-091252.md`

## Worktree structure (병렬 개발용)

| Worktree path | Branch | 담당 Phase |
|---------------|--------|-----------|
| `/Users/MACPRO/avatar` | `main` | Phase A (Scaffold) + B (Stores) + C (Assets) + D (Audio) + E (Common UI) + K (Deploy) |
| `/Users/MACPRO/avatar-editor` | `feat/editor` | Phase F (CharacterPicker) + G (CharacterEditor) |
| `/Users/MACPRO/avatar-room` | `feat/room` | Phase H (RoomScene + 5 objects) |
| `/Users/MACPRO/avatar-ui` | `feat/ui` | Phase I (Settings) + J (Onboarding) + L (Component tests) |

## Implementation order

1. **main**에서 foundation 완료 (Phase A → B → C → D → E). 다른 worktree는 이를 의존.
2. Foundation merge 후 각 worktree가 `git merge main`으로 sync.
3. 각 worktree에서 자기 phase 작업 (독립 병렬).
4. 각 feature 브랜치를 main으로 merge.
5. main에서 Phase K (GitHub Pages 배포).

## Eng review fixes 적용 필수

`/plan-eng-review` 결과 5개 결정이 plan 파일 하단 `## Eng Review Fixes (2026-05-26)` 섹션에 반영됨. 각 phase 구현 시 원본 task와 fix를 함께 참조.

- D1: Konva HSL filter (CharacterKonva.tsx)
- D2: BASE_URL helper (assets.ts)
- D3: Tap-to-start onboarding
- D4: Static splash in index.html
- D5 (E1-E8): ErrorBoundary, resize clamp, silent button, voice fallback, public repo, unsubscribe, tests, orientation 설명
