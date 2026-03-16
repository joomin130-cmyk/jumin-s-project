# TDS Design Tokens Reference

> **규칙: 모든 색상, 타이포그래피, 간격, 모서리 반경, 모션, 그림자는 반드시 토큰을 사용한다. 숫자나 hex 값을 인라인으로 작성하지 않는다.**

---

## Colors (`foundation/colors.css`)

| 카테고리 | 토큰 | 용도 |
|---|---|---|
| **텍스트** | `--color-text` | 기본 본문 |
| | `--color-text-secondary` | 보조 (설명, 힌트) |
| | `--color-text-tertiary` | 3차 (placeholder, disabled) |
| | `--color-text-inverse` | 반전 (어두운 배경 위) |
| **배경** | `--color-background` | 페이지 배경 |
| | `--color-surface` | 카드/패널 |
| | `--color-surface-elevated` | 부상된 표면 (white) |
| | `--color-surface-dimmed` | 흐린 배경 |
| **Primary** | `--color-primary` | 주 강조색 |
| | `--color-primary-hover` | hover 상태 |
| | `--color-primary-weak` | 연한 배경 |
| | `--color-primary-text` | 주 강조색 위 텍스트 |
| **Danger** | `--color-danger` | 위험/삭제 |
| | `--color-danger-weak` | 연한 위험 배경 |
| | `--color-danger-text` | 위험색 위 텍스트 |
| **Success** | `--color-success` | 성공 |
| | `--color-success-weak` | 연한 성공 배경 |
| **Warning** | `--color-warning` | 경고 |
| | `--color-warning-weak` | 연한 경고 배경 |
| **Neutral** | `--color-neutral` | 중립 |
| | `--color-neutral-weak` | 연한 중립 |
| **보더** | `--color-border` | 기본 선 |
| | `--color-border-active` | 활성화 선 |
| | `--color-border-weak` | 미세한 구분선 |
| **상태** | `--color-state-hover` | hover 오버레이 |
| | `--color-state-focus` | focus 오버레이 |
| | `--color-state-active` | active 오버레이 |

**원시 색상 (직접 접근이 필요한 경우만)**
- Grey: `--grey50` ~ `--grey900`, `--greyOpacity50` ~ `--greyOpacity900`
- `--orange600` (주황 강조), `--grey500` (중간 회색)

---

## Typography (`foundation/typography.css`)

```tsx
fontFamily: 'var(--font-family)'

// 항상 3개 속성을 세트로 사용 (fontWeight TypeScript 캐스팅 필수)
style={{
  fontSize: 'var(--t4-size)',
  fontWeight: 'var(--t4-weight)' as React.CSSProperties['fontWeight'],
  lineHeight: 'var(--t4-line-height)',
}}
```

### 메인 스케일 (t1–t7) — 구조적 제목·본문

| 토큰 | 크기/굵기 | 줄높이 | 사용 예 |
|---|---|---|---|
| `--t1-*` | 30px/700 | 40px | 온보딩 히어로, 랜딩 대형 타이틀 |
| `--t2-*` | 26px/700 | 34px | 섹션 대제목, 모달 타이틀 |
| `--t3-*` | 22px/700 | 30px | 카드 메인 타이틀, 페이지 소제목 |
| `--t4-*` | 20px/600 | 28px | **Top 바 타이틀**, BottomSheet 타이틀 |
| `--t5-*` | 18px/600 | 26px | BottomInfo 타이틀, 강조 섹션 헤더 |
| `--t6-*` | 16px/500 | 24px | **본문 텍스트**, TextField 입력값 |
| `--t7-*` | 13px/500 | 19.5px | 보조 본문, 캡션 |

### 서브 스케일 (st1–st13) — 세밀한 UI 레이블

| 토큰 | 크기/굵기 | 사용 예 |
|---|---|---|
| `--st1-*` | 15px/700 | 강조 레이블, 섹션 키 포인트 |
| `--st2-*` | 15px/600 | 목록 행 주요 텍스트 (ListRow.Texts label) |
| `--st3-*` | 15px/500 | **Top 서브타이틀**, 일반 목록 보조 텍스트 |
| `--st4-*` | 14px/700 | 강조 소레이블 |
| `--st5-*` | 14px/600 | Top LowerCTA 버튼, 메뉴 항목 |
| `--st6-*` | 14px/500 | ListRow subTitle, 폼 설명 |
| `--st7-*` | 13px/700 | 작은 강조 레이블 |
| `--st8-*` | 13px/600 | **TextField 라벨**, ListRow 캡션 |
| `--st9-*` | 12px/700 | 배지 텍스트 강조 |
| `--st10-*` | 12px/600 | 배지, 칩 레이블 |
| `--st11-*` | 12px/500 | **TextField 에러/도움말** 메시지 |
| `--st12-*` | 11px/500 | 극소 주석, 법적 텍스트 |
| `--st13-*` | 11px/400 | 극소 보조 텍스트 |

---

## Spacing (`foundation/spacing.css`)

**패딩, 갭, 마진에 반드시 사용. ❌ 하드코딩 금지**

```tsx
// ✅
padding: 'var(--sp-16) var(--sp-20)'
gap: 'var(--sp-12)'

// ❌
padding: '16px 20px'
gap: 12
```

| `--sp-2` | `--sp-4` | `--sp-6` | `--sp-8` | `--sp-10` | `--sp-12` | `--sp-16` | `--sp-20` |
|---|---|---|---|---|---|---|---|
| 2px | 4px | 6px | 8px | 10px | 12px | 16px | 20px |

| `--sp-24` | `--sp-28` | `--sp-32` | `--sp-36` | `--sp-40` | `--sp-48` | `--sp-56` | `--sp-64` |
|---|---|---|---|---|---|---|---|
| 24px | 28px | 32px | 36px | 40px | 48px | 56px | 64px |

> 스케일에 없는 값 (14px, 18px 등): `width`/`height`는 리터럴 유지. `padding`/`gap`은 근접 토큰으로 매핑.

---

## Radius (`foundation/radius.css`)

**borderRadius에 반드시 사용. ❌ 하드코딩 금지**

| 토큰 | 값 | 용도 |
|---|---|---|
| `--radius-none` | 0px | |
| `--radius-xs` | 4px | 핸들, 포커스 링 |
| `--radius-sm` | 8px | 배지, 툴팁, 칩 |
| `--radius-md` | 10px | SegmentedControl, 소형 버튼 |
| `--radius-lg` | 12px | 버튼, Toast, SearchField |
| `--radius-input` | 14px | **TextField 컨테이너**, 아이콘 박스 |
| `--radius-xl` | 16px | 메뉴, 목록 행 |
| `--radius-2xl` | 20px | BottomSheet, StatCard |
| `--radius-card` | 28px | **메인 콘텐츠 카드** |
| `--radius-3xl` | 32px | Modal 다이얼로그 |
| `--radius-full` | 9999px | 원형, Switch, ProgressBar |

---

## Motion (`foundation/motion.css`)

**transition, animation에 반드시 사용**

```tsx
transition: `background var(--motion-duration-fast) var(--motion-ease-out)`
transition: `all var(--motion-duration-normal) var(--motion-ease-in-out)`
```

| 토큰 | 값 | 용도 |
|---|---|---|
| `--motion-duration-instant` | 0.08s | 즉각 반응 (눌림) |
| `--motion-duration-fast` | 0.15s | 색상/상태 전환 |
| `--motion-duration-normal` | 0.20s | 일반 전환 |
| `--motion-duration-spring` | 0.35s | 스프링 해제 |
| `--motion-ease-in-out` | cubic-bezier(0.4,0,0.2,1) | 기본 이징 |
| `--motion-ease-out` | cubic-bezier(0,0,0.2,1) | 감속 이징 |
| `--motion-ease-spring` | cubic-bezier(0.34,1.56,0.64,1) | 바운스 이징 |

---

## Shadow (`foundation/spacing.css`)

**box-shadow에 반드시 사용. 다크모드 자동 대응.**

| 토큰 | 용도 |
|---|---|
| `--shadow-sm` | 입력 포커스, 핸들 |
| `--shadow-md` | **카드 부상** |
| `--shadow-lg` | **드롭다운, 메뉴** |
| `--shadow-xl` | **모달, 오버레이** |

```tsx
boxShadow: 'var(--shadow-md)'
```

---

## Z-index

| 토큰 | 값 |
|---|---|
| `--z-modal` | 1000 |
| `--z-toast` | 1100 |
| `--z-tooltip` | 1200 |
