# TDS Mobile Design System — AI Usage Guide

## Critical Rule: Never Create UI Components from Scratch

This project has a complete design system. **Always use existing components.** Do not write raw HTML elements (`<button>`, `<input>`, `<div>` wrappers, etc.) when a component already covers the use case.

All components are available via the single import path:
```ts
import { Button, TextField, Modal, ... } from './design-system';
// or from '@/design-system' depending on tsconfig paths
```

---

## Available Components

### Basic
| Component | Import name | File |
|-----------|-------------|------|
| Badge | `Badge` | `components/Badge/Badge.tsx` |
| Border | `Border` | `components/Border/Border.tsx` |
| Button | `Button` | `components/Button/Button.tsx` |
| Checkbox | `Checkbox` | `components/Checkbox/Checkbox.tsx` |
| Icon Button | `IconButton` | `components/IconButton/IconButton.tsx` |
| Text Button | `TextButton` | `components/TextButton/TextButton.tsx` |
| Switch | `Switch` | `components/Switch/Switch.tsx` |

### Input
| Component | Import name | File |
|-----------|-------------|------|
| Text Field | `TextField` | `components/TextField/TextField.tsx` |
| Text Area | `TextArea` | `components/TextField/TextArea.tsx` |
| Split Text Field | `SplitTextField` | `components/TextField/SplitTextField.tsx` |
| Search Field | `SearchField` | `components/SearchField/SearchField.tsx` |
| Slider | `Slider` | `components/Slider/Slider.tsx` |
| Number Stepper | `NumberStepper` | `components/NumberStepper/NumberStepper.tsx` |

### Navigation & Selection
| Component | Import name | File |
|-----------|-------------|------|
| Tab | `Tab` | `components/Tab/Tab.tsx` |
| Segmented Control | `SegmentedControl` | `components/SegmentedControl/SegmentedControl.tsx` |
| Menu | `Menu` | `components/Menu/Menu.tsx` |

### Data Display
| Component | Import name | File |
|-----------|-------------|------|
| List | `List` | `components/List/List.tsx` |
| List Row | `ListRow` | `components/ListRow/ListRow.tsx` |
| List Header/Footer | `ListHeader`, `ListFooter` | `components/ListRow/ListHeaderFooter.tsx` |
| Progress Bar | `ProgressBar` | `components/ProgressBar/ProgressBar.tsx` |
| Progress Stepper | `ProgressStepper` | `components/ProgressStepper/ProgressStepper.tsx` |
| Rating | `Rating` | `components/Rating/Rating.tsx` |
| Skeleton | `Skeleton` | `components/Skeleton/Skeleton.tsx` |

### Feedback & Overlay
| Component | Import name | File |
|-----------|-------------|------|
| Toast | `Toast`, `ToastProvider` | `components/Toast/Toast.tsx` |
| Tooltip | `Tooltip` | `components/Tooltip/Tooltip.tsx` |
| Modal | `Modal` | `components/Modal/Modal.tsx` |
| Alert Dialog | `AlertDialog` | `components/Dialog/Dialog.tsx` |
| Confirm Dialog | `ConfirmDialog` | `components/Dialog/Dialog.tsx` |
| Bottom Sheet | `BottomSheet` | `components/BottomSheet/BottomSheet.tsx` |
| Bottom Info | `BottomInfo` | `components/BottomInfo/BottomInfo.tsx` |
| Bottom CTA | `BottomCTA` | `components/BottomCTA/BottomCTA.tsx` |
| Loader | `Loader` | `components/Loader/Loader.tsx` |

### Navigation
| Component | Import name | File |
|-----------|-------------|------|
| Top Bar | `Top` | `components/Top/Top.tsx` |

### Hooks
| Hook | Import name | File |
|------|-------------|------|
| Dialog state | `useDialog` | `hooks/useDialog.ts` |
| Toast | `useToast` | `hooks/useToast.ts` |
| Bottom Sheet | `useBottomSheet` | `hooks/useBottomSheet.ts` |

---

## Key API Contracts

### Button
```tsx
<Button
  color="primary"       // 'primary' | 'danger' | 'light' | 'dark'
  variant="fill"        // 'fill' | 'weak'
  display="inline"      // 'inline' | 'full'  — NOTE: 'block' does NOT exist
  size="medium"         // 'small' | 'medium' | 'large' | 'xlarge'
  loading={false}
  disabled={false}
  as="button"           // 'button' | 'a'
>
  Label
</Button>
```

### AlertDialog
```tsx
// onClose, NOT onOpenChange
<AlertDialog
  open={open}
  onClose={() => setOpen(false)}   // REQUIRED — () => void
  title="제목"
  description="내용"
  confirmLabel="확인"
  onConfirm={() => { /* action */ }}  // auto-closes after — do NOT call onClose here
/>
```

### ConfirmDialog (compound component)
```tsx
<ConfirmDialog
  open={open}
  onClose={() => setOpen(false)}
  actionsLayout="split"   // 'split' (equal-width) | 'end' (right-aligned)
  title={<ConfirmDialog.Title>제목</ConfirmDialog.Title>}
  description={<ConfirmDialog.Description>내용</ConfirmDialog.Description>}
  cancelButton={
    <ConfirmDialog.CancelButton onClick={() => {}}>
      취소  {/* auto-closes — do NOT call onClose manually */}
    </ConfirmDialog.CancelButton>
  }
  confirmButton={
    <ConfirmDialog.ConfirmButton color="danger" onClick={() => { /* action */ }}>
      삭제  {/* auto-closes — do NOT call onClose manually */}
    </ConfirmDialog.ConfirmButton>
  }
/>
```

### Modal (low-level primitive — prefer AlertDialog/ConfirmDialog)
```tsx
<Modal open={open} onOpenChange={setOpen}>
  <Modal.Overlay />
  <Modal.Content>
    {/* content */}
  </Modal.Content>
</Modal>
```

### Tab (compound component)
```tsx
<Tab defaultValue="tab1" size="large">   // size: 'small' | 'large'
  <Tab.List fluid ariaLabel="섹션">
    <Tab.Item value="tab1">탭 1</Tab.Item>
    <Tab.Item value="tab2" disabled>탭 2</Tab.Item>
  </Tab.List>
  <Tab.Panel value="tab1">내용 1</Tab.Panel>
  <Tab.Panel value="tab2">내용 2</Tab.Panel>
</Tab>
```

### useToast
```tsx
const toast = useToast();
toast.show('메시지', {
  type: 'default' | 'success' | 'error' | 'warning',
  position: 'top' | 'bottom',   // ToastPosition
  duration: 3000,
});
```

### ListRow
```tsx
// ⚠️ props 이름 주의: title/description이 아니라 contents/subTitle
<ListRow
  contents="항목 이름"           // React.ReactNode — 기본 텍스트 또는 커스텀 노드
  subTitle="부가 설명"           // React.ReactNode? — contents 아래 작은 텍스트
  left={<ListRow.AssetIcon>...</ListRow.AssetIcon>}  // 왼쪽 영역
  right={<Switch ... />}        // 오른쪽 영역 (Switch, Badge 등)
  withArrow={false}             // true면 오른쪽에 ChevronRight 자동 추가
  verticalPadding="medium"      // 'small' | 'medium' | 'large' | 'xlarge'
  nonInteractive={false}        // Switch 등 right에 인터랙션이 있을 때 true
  onClick={() => {}}            // 클릭 핸들러 (HTMLAttributes에서 상속)
/>

// 왼쪽 에셋 서브컴포넌트
<ListRow.AssetIcon shape="squircle" size={40} color="#eee">
  <Icon />
</ListRow.AssetIcon>

<ListRow.AssetImage src="..." shape="squircle" size={40} />
<ListRow.AssetText size={40}>AB</ListRow.AssetText>

// 텍스트 레이아웃 서브컴포넌트 (contents 대신 복잡한 텍스트 배치에 사용)
<ListRow.Texts
  label="주 텍스트"
  description="보조 텍스트"
  caption="캡션"
  layout="2RowTypeA"    // '1RowTypeA'|'1RowTypeB'|'2RowTypeA'~'D'|'3RowTypeA'~'C'
  align="left"          // 'left' | 'right'
/>
```

### ListHeader / ListFooter
```tsx
// ⚠️ ListHeader는 label이 아니라 title
<ListHeader
  title="섹션 이름"        // string (필수)
  description="부가 설명" // string?
  rightAction={<TextButton>전체보기</TextButton>}  // React.ReactNode?
/>

// ⚠️ ListFooter는 children으로 콘텐츠 전달 (label prop 없음)
<ListFooter align="left">  {/* 'left' | 'center' | 'right' */}
  주의사항 텍스트
</ListFooter>
```

### NumberStepper
```tsx
// 키보드 없이 정수를 증감하는 컴포넌트 (완전 controlled)
<NumberStepper
  value={count}
  onChange={setCount}
  min={0}              // 하한 — 이 값에서 − 버튼 비활성화 (기본 0)
  max={10}             // 상한 — 이 값에서 + 버튼 비활성화 (기본 100)
  step={1}             // 증감 단위 (기본 1)
  variant="field"      // 'field' (테두리 박스) | 'standalone' (원형 버튼)
  size="medium"        // 'small' | 'medium' | 'large'
  disabled={false}
/>
```
- `variant="field"`: 하나의 bordered box 안에 −/숫자/+ 가 들어가는 TextField 스타일
- `variant="standalone"`: 원형 버튼과 숫자가 독립적으로 배치되는 수량 선택 카운터
- 내부 state 없음 — 항상 `value` + `onChange` 쌍으로 사용

### List — 패딩 통일 패턴
`ListRow`, `ListHeader`, `ListFooter`는 모두 `--tds-list-padding-h` CSS 변수(기본 24px)로
가로 패딩이 연동되어 있습니다. **기본값 그대로 쓰면 자동으로 좌측이 정렬됩니다.**

패딩을 바꾸고 싶을 때는 부모에 변수 한 줄만 추가합니다:
```tsx
// 예: 더 좁은 패딩이 필요한 카드 안 리스트
<div style={{ '--tds-list-padding-h': '16px' } as React.CSSProperties}>
  <ListHeader title="섹션" />
  <ListRow contents="항목" withArrow />
  <ListFooter>안내 텍스트</ListFooter>
</div>
```

---

## Design Tokens (CSS Custom Properties)

Defined in `src/design-system/foundation/colors.css` and companion files.

### Colors
- `--color-primary`, `--color-danger`
- `--color-text`, `--color-text-secondary`, `--color-text-disabled`
- `--color-background`, `--color-background-secondary`

### Typography sizes
- `--t1-size` through `--t8-size`

### Radius
- `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--radius-2xl`, `--radius-3xl`, `--radius-full`

### Z-index
- `--z-modal`, `--z-toast`, `--z-tooltip`

---

## Common Mistakes to Avoid

1. **`display="block"` does not exist on Button** — use `display="full"` instead.
2. **`AlertDialog` uses `onClose`, not `onOpenChange`** — same signature as `ConfirmDialog.onClose`.
3. **`ConfirmDialog.CancelButton` and `.ConfirmButton` auto-close** — never call `onClose()` inside their `onClick`.
4. **`actionsLayout` values are `'split'` and `'end'`** — not `'horizontal'` or `'right'`.
5. **Do not import from deep paths** — always import from `'./design-system'` (the index).
6. **Do not create custom modal/dialog/toast markup** — `Modal`, `AlertDialog`, `ConfirmDialog`, and `BottomSheet` cover all overlay patterns.
7. **`ListRow` uses `contents` / `subTitle`**, not `title` / `description` — these are common wrong guesses.
8. **`ListHeader` uses `title`** (string), not `label`. **`ListFooter`** uses `children`, not `label`.
9. **`ListRow` with Switch/interactive right element** — add `nonInteractive` to prevent the row itself from being a click target.
