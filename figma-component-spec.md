# TDS Mobile — Figma 컴포넌트 스펙

> 이 문서는 코드와 1:1 대응하는 Figma 컴포넌트 구조를 정의합니다.
> `tokens.json`을 Tokens Studio로 먼저 임포트한 뒤 이 스펙을 따라 컴포넌트를 제작하세요.

---

## 1. 토큰 셋업 (Tokens Studio → Figma Variables)

### 순서
1. Figma 플러그인 검색 → **Tokens Studio for Figma** 설치
2. 플러그인 실행 → Settings → Import from file → `tokens.json` 선택
3. 좌측 패널에서 토큰 세트 확인:
   - `primitive` — 색상 팔레트 (Figma에서 숨김 처리)
   - `semantic/light` — 라이트 모드 시멘틱 토큰
   - `semantic/dark` — 다크 모드 시멘틱 토큰
   - `typography`, `radius`, `spacing`, `motion`
4. **Sync Variables** 버튼 클릭
5. Variable Collection 생성:
   - `Color` (Mode: Light / Dark) → `semantic/light`, `semantic/dark` 각각 매핑
   - `Primitive Color` (숨김) → `primitive`
   - `Typography`, `Radius`, `Spacing`, `Motion`

---

## 2. 컴포넌트 제작 가이드

### 컴포넌트 계층 구조
```
Components (Page)
├── 🟡 Foundation
│   ├── Color Palette
│   └── Typography Scale
├── 🔵 Basic
│   ├── Badge
│   ├── Button
│   ├── IconButton
│   ├── TextButton
│   ├── Checkbox
│   └── Switch
├── 🟢 Input
│   ├── TextField
│   ├── TextArea
│   ├── SearchField
│   ├── Slider
│   └── NumberStepper
├── 🟠 Navigation & Selection
│   ├── Tab
│   └── SegmentedControl
├── 🔴 Data Display
│   ├── ListRow
│   ├── ProgressBar
│   ├── ProgressStepper
│   ├── Rating
│   └── Skeleton
└── 🟣 Overlay
    ├── Toast
    ├── Modal
    ├── AlertDialog
    ├── BottomSheet
    ├── BottomInfo
    └── BottomCTA
```

---

## 3. 컴포넌트별 상세 스펙

---

### Badge
**파일**: `components/Badge/Badge.tsx`

| Property | Type | Values | Default |
|----------|------|---------|---------|
| `variant` | Variant | `fill`, `weak` | `fill` |
| `size` | Variant | `xxsmall`, `xsmall`, `small`, `medium`, `large`, `xlarge` | `medium` |
| `color` | Variant | `blue`, `teal`, `green`, `red`, `yellow`, `elephant` | `blue` |
| `label` | Text | 텍스트 | — |

**Figma 구조**:
```
Badge (Component Set)
└── Badge (Component)
    ├── Properties: variant, size, color
    └── Frame (Auto Layout: H, Center, HugxHug)
        └── Text (label)
```

**사이즈 별 크기**:
| size | height | padding H | font | radius |
|------|--------|-----------|------|--------|
| xxsmall | 16 | 4 | 11/500 | full |
| xsmall  | 20 | 6 | 13/500 | sm (8) |
| small   | 24 | 8 | 13/500 | sm (8) |
| medium  | 28 | 10 | 15/600 | sm (8) |
| large   | 32 | 12 | 16/500 | md (10) |
| xlarge  | 40 | 16 | 18/600 | md (10) |

**색상 토큰**:
- `fill/blue` → bg: `color.primary`, text: `color.textInverse`
- `weak/blue` → bg: `color.primaryWeak`, text: `color.primaryText`
- `fill/red` → bg: `color.danger`, text: `color.textInverse`
- `weak/red` → bg: `color.dangerWeak`, text: `color.dangerText`
- `fill/green` → bg: `color.success`, text: `color.textInverse`
- `weak/green` → bg: `color.successWeak`, text: `color.successText`
- `fill/yellow` → bg: `color.warning`, text: `color.textInverse`
- `weak/yellow` → bg: `color.warningWeak`, text: `color.warningText`
- `fill/elephant` → bg: `color.neutral`, text: `color.textInverse`
- `weak/elephant` → bg: `color.neutralWeak`, text: `color.neutralText`

---

### Button
**파일**: `components/Button/Button.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `color` | `primary`, `danger`, `light`, `dark` | `primary` |
| `variant` | `fill`, `weak` | `fill` |
| `size` | `small`, `medium`, `large`, `xlarge` | `medium` |
| `display` | `inline`, `full` | `inline` |
| `state` | `default`, `loading`, `disabled` | `default` |

**사이즈 별 크기**:
| size | height | padding H | font | radius |
|------|--------|-----------|------|--------|
| small  | 36 | 14 | st5 (14/600) | sm (8) |
| medium | 44 | 18 | st2 (15/600) | lg (12) |
| large  | 52 | 20 | t5 (18/600) | lg (12) |
| xlarge | 60 | 24 | t5 (18/600) | lg (12) |

**색상 토큰** (variant=fill):
- `primary` → bg: `color.primary`, text: `color.textInverse`
- `danger` → bg: `color.danger`, text: `color.textInverse`
- `dark` → bg: `color.neutral`, text: `color.textInverse`
- `light` → bg: `color.light`, text: `color.text`

**색상 토큰** (variant=weak):
- `primary` → bg: `color.primaryWeak`, text: `color.primaryText`
- `danger` → bg: `color.dangerWeak`, text: `color.dangerText`
- `dark` → bg: `color.neutralWeak`, text: `color.neutralText`

---

### IconButton
**파일**: `components/IconButton/IconButton.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `color` | `primary`, `danger`, `neutral`, `light` | `neutral` |
| `variant` | `fill`, `weak`, `ghost` | `ghost` |
| `size` | `small`, `medium`, `large` | `medium` |
| `shape` | `circle`, `square` | `square` |

**사이즈**:
| size | dimension |
|------|-----------|
| small | 32×32 |
| medium | 40×40 |
| large | 48×48 |

---

### TextButton
**파일**: `components/TextButton/TextButton.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `size` | `small`, `medium`, `large` | `medium` |
| `color` | `primary`, `neutral`, `danger` | `primary` |

**구조** (Auto Layout H, HugxHug):
- 아이콘 Left (optional) + Text + 아이콘 Right (optional)
- 언더라인 텍스트 스타일

---

### Switch
**파일**: `components/Switch/Switch.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `checked` | `on`, `off` | `off` |
| `disabled` | `true`, `false` | `false` |
| `size` | `small`, `medium` | `medium` |

**구조**:
```
Switch
├── Track (Auto Layout: radius=full)
│   └── Thumb (Circle)
```

**토큰**:
- Track ON: bg = `color.primary`
- Track OFF: bg = `color.border`
- Thumb: bg = `color.light` (`#ffffff`)

---

### Checkbox
**파일**: `components/Checkbox/Checkbox.tsx`

| Property | Values |
|----------|--------|
| `state` | `unchecked`, `checked`, `indeterminate` |
| `disabled` | `true`, `false` |
| `size` | `small`, `medium` |

**구조**:
```
Checkbox (20×20 or 24×24)
├── Border (stroke: color.border, radius: xs=4)
├── Fill (checked: color.primary)
└── Icon (Checkmark, white)
```

---

### TextField
**파일**: `components/TextField/TextField.tsx`

| Property | Values |
|----------|--------|
| `state` | `default`, `focused`, `filled`, `error`, `disabled` |
| `size` | `small`, `medium`, `large` |
| `type` | `text`, `password`, `number` |

**구조**:
```
TextField
├── Label (Text, st6)
├── Container (Auto Layout H, height=52, radius=input=14)
│   ├── Leading Icon (optional)
│   ├── Input Text
│   └── Trailing Icon (optional)
└── Helper Text (Text, st11)
```

**토큰**:
- Container bg: `color.surface`
- Container border: `color.border` → focused: `color.primary`
- Error border: `color.danger`
- Placeholder text: `color.textTertiary`
- Input text: `color.text`

---

### SearchField
**파일**: `components/SearchField/SearchField.tsx`

**구조**:
```
SearchField (radius=lg=12, height=44)
├── Search Icon (left)
├── Input Text
└── Clear Button (right, optional)
```

---

### Slider
**파일**: `components/Slider/Slider.tsx`

| Property | Values |
|----------|--------|
| `disabled` | `true`, `false` |

**구조**:
```
Slider
├── Track Background (height=4, radius=full, color.border)
├── Track Fill (height=4, radius=full, color.primary)
└── Thumb (circle, 20×20, color.primary)
```

---

### NumberStepper
**파일**: `components/NumberStepper/NumberStepper.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `variant` | `field`, `standalone` | `field` |
| `size` | `small`, `medium`, `large` | `medium` |

**구조** (variant=field):
```
NumberStepper (Auto Layout H, border, radius=sm)
├── Minus Button
├── Value Text (Center)
└── Plus Button
```

---

### Tab
**파일**: `components/Tab/Tab.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `size` | `small`, `large` | `large` |
| `fluid` | `true`, `false` | `false` |

**구조**:
```
Tab (Component Set)
├── Tab.List (Auto Layout H, relative position)
│   ├── Tab.Item × N (각 탭 아이템)
│   └── Indicator (absolute bottom, height=2, color.primary)
└── Tab.Panel (Content Area)
```

**Tab.Item 상태**: `default`, `active`, `disabled`
**Indicator**: 활성 탭 아래에 슬라이딩 (width = 버튼 width, transition 있음)

---

### SegmentedControl
**파일**: `components/SegmentedControl/SegmentedControl.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `size` | `small`, `medium`, `large` | `medium` |

**구조**:
```
SegmentedControl (Auto Layout H, bg=color.surface, radius=md=10)
├── Segment.Item × N
│   └── Text
└── Selected Indicator (absolute, bg=color.background, radius=md-2, shadow)
```

---

### ListRow
**파일**: `components/ListRow/ListRow.tsx`

| Property | Values |
|----------|--------|
| `verticalPadding` | `small`, `medium`, `large`, `xlarge` |
| `withArrow` | `true`, `false` |
| `nonInteractive` | `true`, `false` |

**구조**:
```
ListRow (Auto Layout H, padding H=24)
├── Left Asset (optional)
│   ├── AssetIcon (squircle/circle, 40×40)
│   ├── AssetImage (squircle/circle)
│   └── AssetText (monogram)
├── Texts (Auto Layout V, flex=1)
│   ├── Label (st5/st6)
│   └── Description (st11, color.textSecondary)
└── Right (optional)
    ├── Switch
    ├── Badge
    ├── ChevronRight
    └── Custom
```

**수직 패딩**:
| size | padding V |
|------|-----------|
| small | 12 |
| medium | 16 |
| large | 20 |
| xlarge | 24 |

---

### ListHeader & ListFooter
**파일**: `components/ListRow/ListHeaderFooter.tsx`

**ListHeader 구조**:
```
ListHeader (Auto Layout H, padding H=24, padding V=8 top 16)
├── Title Text (st4, color.text)
├── Description Text (st11, color.textSecondary, optional)
└── Right Action (optional)
```

**ListFooter 구조**:
```
ListFooter (padding H=24, padding top=8)
└── Text (st11, color.textSecondary)
```

---

### ProgressBar
**파일**: `components/ProgressBar/ProgressBar.tsx`

| Property | Values | Default |
|----------|--------|---------|
| `color` | `primary`, `danger`, `success` | `primary` |
| `size` | `small`, `medium` | `medium` |

**구조**:
```
ProgressBar (height=4 or 8, radius=full, bg=color.border)
└── Fill (height=100%, radius=full, bg=color.primary)
```

---

### ProgressStepper
**파일**: `components/ProgressStepper/ProgressStepper.tsx`

**구조**:
```
ProgressStepper (Auto Layout H, gap=8)
├── Step × N
│   ├── Circle (completed: color.primary, current: border, pending: color.border)
│   └── Connector Line
```

---

### Rating
**파일**: `components/Rating/Rating.tsx`

**구조**:
```
Rating (Auto Layout H, gap=4)
└── Star × 5
    ├── Filled (color.warning)
    └── Empty (color.border)
```

---

### Skeleton
**파일**: `components/Skeleton/Skeleton.tsx`

**구조**: Rectangle + shimmer animation
색상: `color.surfaceDimmed` → `color.border` (shimmer)

---

### Toast
**파일**: `components/Toast/Toast.tsx`

| Property | Values |
|----------|--------|
| `type` | `default`, `success`, `error`, `warning` |
| `position` | `top`, `bottom` |

**구조**:
```
Toast (Auto Layout H, radius=lg=12, padding=16, shadow)
├── Icon (optional, type별 색상)
├── Message Text (st6, color.text)
└── Action Button (optional)
```

---

### Modal
**파일**: `components/Modal/Modal.tsx`

**구조**:
```
Modal
├── Overlay (rgba(0,0,0,0.4), full screen)
└── Content (bg=color.background, radius=3xl=32, padding=24)
    └── {children}
```

---

### AlertDialog
**파일**: `components/Dialog/Dialog.tsx`

| Property | Values |
|----------|--------|
| `confirmColor` | `primary`, `danger` |

**구조**:
```
AlertDialog (width=320, radius=3xl=32)
├── Title (t5, font-weight=700)
├── Description (t7, color.textSecondary)
└── Actions (Auto Layout H, gap=8)
    └── Confirm Button (full width)
```

---

### ConfirmDialog
**파일**: `components/Dialog/Dialog.tsx`

| Property | Values |
|----------|--------|
| `actionsLayout` | `split`, `end` |

**구조**:
```
ConfirmDialog (width=320, radius=3xl=32)
├── Title
├── Description
└── Actions
    ├── split: 2 equal buttons side by side
    └── end: right-aligned buttons
```

---

### BottomSheet
**파일**: `components/BottomSheet/BottomSheet.tsx`

**구조**:
```
BottomSheet
├── Overlay (rgba(0,0,0,0.4))
└── Container (bg=color.background, radius-top=3xl=32, margin=16)
    ├── Handle (36×4, radius=full, color.borderActive)
    └── Content (padding=0 20 20)
        └── {children}
```

---

### BottomCTA
**파일**: `components/BottomCTA/BottomCTA.tsx`

**구조**:
```
BottomCTA (Auto Layout H, padding=16 20, bg=color.background)
├── Button (full width, or)
├── Secondary Button + Primary Button (split)
└── Safe Area inset (bottom)
```

---

### Top (TopBar)
**파일**: `components/Top/Top.tsx`

| Property | Values |
|----------|--------|
| `variant` | `default`, `transparent` |

**구조**:
```
Top (Auto Layout H, height=56, padding H=8)
├── Left (Back button, IconButton)
├── Title (Center, t6/500)
└── Right (IconButton × 1-2, optional)
```

---

## 4. 컴포넌트 제작 팁

### Auto Layout 규칙
- **모든 컴포넌트**: Auto Layout 사용
- **Hug Contents**: 내부 콘텐츠 기준 (inline 버튼, 뱃지 등)
- **Fill Container**: 부모 너비 채우기 (full 버튼, ListRow)

### Variant 명명 규칙
```
color=primary, variant=fill, size=medium, state=default
```
코드의 prop 이름을 그대로 사용

### Variable 연결
- 모든 색상 → `Color` Variable Collection (Light/Dark 자동 전환)
- 타이포그래피 → Text Style 또는 `Typography` Variable
- 간격/크기 → `Spacing`, `Radius` Variable

### State Layer (상호작용)
hover/active/focus 상태:
- Hover: `color.stateHover` = `rgba(0,0,0,0.04)` (Light)
- Active: `color.stateActive` = `rgba(0,0,0,0.1)` (Light)
- Focus: `color.stateFocus` = `rgba(0,0,0,0.07)` (Light)

---

## 5. Code Connect 연결

컴포넌트 제작 후, 각 Figma 컴포넌트와 소스 코드를 연결하려면:

```
Claude에게:
"Figma 컴포넌트 [URL]과 Badge 컴포넌트를 Code Connect로 연결해줘"
```

Claude는 `add_code_connect_map` 도구를 사용해 자동으로 연결합니다.

---

*Generated from TDS Mobile Design System source code — 2026.03.04*
