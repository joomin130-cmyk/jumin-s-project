# TDS Mobile Design System

모바일 우선의 React 컴포넌트 라이브러리입니다. 시맨틱 색상 토큰 기반의 다크 모드, ARIA 접근성, TypeScript를 완벽 지원합니다.

---

## 목차

- [시작하기](#시작하기)
- [Foundation](#foundation)
  - [색상 토큰](#색상-토큰)
  - [타이포그래피](#타이포그래피)
  - [간격 및 반경](#간격-및-반경)
  - [다크 모드](#다크-모드)
- [컴포넌트](#컴포넌트)
  - [Basic](#basic)
  - [Input](#input)
  - [Navigation & Selection](#navigation--selection)
  - [Data Display](#data-display)
  - [Feedback & Overlay](#feedback--overlay)
  - [Navigation](#navigation)
- [Hooks](#hooks)
- [접근성](#접근성)

---

## 시작하기

### 설치

```bash
# 의존성 설치 (lucide-react 필요)
npm install lucide-react
```

### 전역 스타일 등록

`main.tsx` (또는 앱 진입점)에서 Foundation CSS를 가져옵니다.

```tsx
// main.tsx
import './design-system/foundation/colors.css';
import './design-system/foundation/spacing.css';
import './design-system/foundation/typography.css';
```

### ToastProvider 감싸기

토스트를 사용하는 경우 앱 최상단을 `ToastProvider`로 감쌉니다.

```tsx
import { ToastProvider } from './design-system';

function App() {
  return (
    <ToastProvider>
      <YourApp />
    </ToastProvider>
  );
}
```

### 컴포넌트 사용

```tsx
import { Button, TextField, Switch } from './design-system';

function MyPage() {
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <TextField label="이름" value={value} onChange={e => setValue(e.target.value)} />
      <Switch checked={checked} onChange={setChecked} label="알림 받기" />
      <Button color="primary" onClick={() => alert('저장!')}>저장</Button>
    </div>
  );
}
```

---

## Foundation

### 색상 토큰

TDS는 **2계층 토큰 구조**를 사용합니다.

- **Primitive 토큰**: 원시 색상 팔레트 (`--grey100`, `--blue500` 등) — 내부 참조 전용
- **Semantic 토큰**: 의미 기반 별칭 (`--color-primary`, `--color-border` 등) — 컴포넌트에서 사용

컴포넌트 스타일 작성 시에는 반드시 **Semantic 토큰**을 사용하세요.

#### Surfaces & Backgrounds

| 토큰 | 라이트 | 다크 | 용도 |
|------|--------|------|------|
| `--color-background` | `#ffffff` | `--grey900` | 페이지 배경 |
| `--color-surface` | `--grey50` | `--grey800` | 카드, 패널 배경 |
| `--color-surface-elevated` | `#ffffff` | `--grey700` | 플로팅 요소, 썸 |
| `--color-surface-dimmed` | `--grey100` | `#14191f` | 비활성 배경, 스켈레톤 |

#### Text & Icons

| 토큰 | 용도 |
|------|------|
| `--color-text` | 기본 텍스트 |
| `--color-text-secondary` | 보조 텍스트 |
| `--color-text-tertiary` | 힌트, 비활성 텍스트 |
| `--color-text-inverse` | 다크 배경 위 텍스트 (툴팁 등) |

#### Borders & Dividers

| 토큰 | 용도 |
|------|------|
| `--color-border` | 기본 테두리, 구분선, 트랙 |
| `--color-border-active` | 활성/포커스 테두리 |
| `--color-border-weak` | 미묘한 구분선 |

#### Intent Colors

| 토큰 접두사 | 의미 | 변형 |
|------------|------|------|
| `--color-primary` | 브랜드/주요 액션 (Blue) | `-hover`, `-active`, `-weak`, `-text` |
| `--color-danger` | 파괴적/오류 (Red) | `-hover`, `-active`, `-weak`, `-text` |
| `--color-success` | 완료/유효 (Green) | `-hover`, `-active`, `-weak`, `-text` |
| `--color-warning` | 경고 (Yellow) | `-hover`, `-active`, `-weak`, `-text` |
| `--color-neutral` | 보조 액션 (Grey) | `-hover`, `-active`, `-weak`, `-text` |
| `--color-light` | 역방향 (White) | `-weak` |

#### State Overlays

| 토큰 | 용도 |
|------|------|
| `--color-state-hover` | hover 상태 오버레이 |
| `--color-state-focus` | focus 상태 오버레이 |
| `--color-state-active` | active/press 상태 오버레이 |

#### Grey Opacity (자동 반전)

`--greyOpacity50` ~ `--greyOpacity900`: 라이트 모드에서는 검정 불투명도, 다크 모드에서는 흰색 불투명도로 자동 전환됩니다.

---

### 타이포그래피

#### 유틸리티 클래스

```html
<!-- 메인 스케일: t1(30px/Bold) ~ t7(13px/Medium) -->
<h1 class="typography-t1">대제목</h1>
<p class="typography-t6">본문 텍스트</p>

<!-- 서브 스케일: st1(15px/Bold) ~ st13(11px/Regular) -->
<span class="typography-st8">라벨 (13px/Semibold)</span>
<span class="typography-st11">보조 메시지 (12px/Medium)</span>
```

| 클래스 | 크기 | 굵기 | 용도 |
|--------|------|------|------|
| `typography-t1` | 30px | 700 | 대제목 |
| `typography-t2` | 26px | 700 | 제목 |
| `typography-t3` | 22px | 700 | 소제목 |
| `typography-t4` | 20px | 600 | 강조 |
| `typography-t5` | 18px | 600 | 강조2 |
| `typography-t6` | 16px | 500 | 본문 |
| `typography-t7` | 13px | 500 | 본문 소 |
| `typography-st8` | 13px | 600 | 입력 레이블 |
| `typography-st11` | 12px | 500 | 에러/도움말 메시지 |

#### 폰트 가중치 유틸리티

```html
<span class="font-weight-bold">굵게</span>
<span class="font-weight-semibold">세미볼드</span>
<span class="font-weight-medium">미디엄</span>
<span class="font-weight-regular">일반</span>
```

---

### 간격 및 반경

#### Spacing

`--sp-2` (2px) ~ `--sp-64` (64px) — 4px 단위 스케일

```css
.my-component { padding: var(--sp-16); gap: var(--sp-8); }
```

#### Border Radius

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--radius-sm` | 6px | 작은 요소 |
| `--radius-md` | 8px | 기본 |
| `--radius-lg` | 12px | 카드, 모달 |
| `--radius-xl` | 16px | 대형 카드 |
| `--radius-2xl` | 20px | 바텀시트 |
| `--radius-3xl` | 32px | 버튼 |
| `--radius-full` | 9999px | Pill/원형 |

#### Z-index

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--z-modal` | 1000 | 모달, 바텀시트 |
| `--z-toast` | 1100 | 토스트 알림 |
| `--z-tooltip` | 1200 | 툴팁 |

---

### 다크 모드

TDS는 두 가지 방식으로 다크 모드를 지원합니다.

**1. 시스템 설정 자동 감지 (기본)**

`@media (prefers-color-scheme: dark)` 로 자동 적용됩니다. `[data-theme="light"]`를 `<html>`에 추가하면 라이트 모드를 강제할 수 있습니다.

**2. 수동 토글**

`<html>` 요소에 `data-theme` 속성을 추가합니다.

```tsx
// 다크 모드 강제
document.documentElement.setAttribute('data-theme', 'dark');

// 라이트 모드 강제
document.documentElement.setAttribute('data-theme', 'light');

// 시스템 설정 따르기 (기본)
document.documentElement.removeAttribute('data-theme');
```

---

## 컴포넌트

### Basic

#### Badge

상태나 카테고리를 나타내는 인라인 뱃지입니다.

```tsx
import { Badge } from './design-system';

<Badge color="primary">NEW</Badge>
<Badge color="danger" size="small">오류</Badge>
<Badge color="success" variant="weak">완료</Badge>
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `color` | `'primary' \| 'danger' \| 'success' \| 'warning' \| 'neutral'` | `'neutral'` | 색상 |
| `size` | `'small' \| 'medium'` | `'medium'` | 크기 |
| `variant` | `'fill' \| 'weak'` | `'fill'` | 스타일 변형 |

---

#### Border

구분선 컴포넌트입니다.

```tsx
import { Border } from './design-system';

<Border />                    {/* 전체 폭 */}
<Border type="padding24" />   {/* 좌우 24px 여백 */}
<Border type="height16" />    {/* 16px 높이 여백 구분선 */}
```

---

#### Button

```tsx
import { Button } from './design-system';

<Button color="primary" onClick={handleClick}>확인</Button>
<Button variant="weak" color="danger" loading={isLoading}>삭제</Button>
<Button display="full" size="large">전체 폭 버튼</Button>
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `color` | `'primary' \| 'dark' \| 'danger' \| 'light'` | `'primary'` | 색상 |
| `variant` | `'fill' \| 'weak' \| 'outline' \| 'ghost'` | `'fill'` | 스타일 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 크기 |
| `display` | `'inline' \| 'full'` | `'inline'` | 전체 폭 여부 |
| `loading` | `boolean` | `false` | 로딩 스피너 표시 |
| `disabled` | `boolean` | `false` | 비활성화 |

---

#### Checkbox

```tsx
import { Checkbox } from './design-system';

// Circle 스타일
<Checkbox.Circle checked={checked} onChange={setChecked} />

// Line 스타일
<Checkbox.Line checked={checked} onChange={setChecked} size={20} />

// 라디오 동작
<Checkbox.Circle inputType="radio" checked={selected === 'a'} onChange={() => setSelected('a')} />
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `checked` | `boolean` | — | 제어 모드 체크 상태 |
| `defaultChecked` | `boolean` | `false` | 비제어 모드 초기 상태 |
| `onChange` | `(checked: boolean) => void` | — | 상태 변경 콜백 |
| `size` | `number` | `24` | 크기 (px) |
| `inputType` | `'checkbox' \| 'radio'` | `'checkbox'` | 입력 타입 |
| `disabled` | `boolean` | `false` | 비활성화 (shake 효과) |

---

#### IconButton

아이콘만 포함된 버튼입니다. 스크린리더를 위해 `label` prop이 필수입니다.

```tsx
import { IconButton } from './design-system';
import { Heart, Share2 } from 'lucide-react';

<IconButton icon={<Heart />} label="좋아요" onClick={handleLike} />
<IconButton icon={<Share2 />} label="공유" variant="outline" color="primary" />
```

---

#### TextButton

텍스트만 있는 경량 버튼입니다.

```tsx
import { TextButton } from './design-system';

<TextButton onClick={handleClick}>더 보기</TextButton>
<TextButton color="danger" underline>삭제</TextButton>
```

---

#### Switch

```tsx
import { Switch } from './design-system';

<Switch checked={enabled} onChange={setEnabled} label="알림" />
<Switch checked={enabled} onChange={setEnabled} size="small" />
<Switch checked={enabled} onChange={setEnabled} size="large" hasTouchEffect={false} />
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `checked` | `boolean` | — | 켜짐/꺼짐 상태 |
| `onChange` | `(checked: boolean) => void` | — | 상태 변경 콜백 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 크기 |
| `hasTouchEffect` | `boolean` | `true` | 터치 압축 효과 |
| `label` | `string` | — | 옆에 표시할 텍스트 |

---

### Input

#### TextField

```tsx
import { TextField } from './design-system';

// 기본
<TextField label="이메일" value={email} onChange={e => setEmail(e.target.value)} />

// 에러 상태
<TextField
  label="비밀번호"
  type="password"
  value={pw}
  onChange={e => setPw(e.target.value)}
  hasError={!isValid}
  errorMessage="8자 이상 입력해주세요"
/>

// 클리어 버튼
<TextField
  label="검색"
  value={query}
  onChange={e => setQuery(e.target.value)}
  clearable
  onClear={() => setQuery('')}
/>
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `variant` | `'box' \| 'line' \| 'big' \| 'hero'` | `'box'` | 스타일 변형 |
| `labelOption` | `'sustain' \| 'appear'` | `'sustain'` | 레이블 표시 방식 |
| `hasError` | `boolean` | `false` | 에러 상태 |
| `errorMessage` | `string` | — | 에러 메시지 |
| `helpMessage` | `string` | — | 도움말 메시지 |
| `clearable` | `boolean` | `false` | 클리어 버튼 표시 |
| `prefix` / `suffix` | `ReactNode` | — | 입력창 앞/뒤 콘텐츠 |

---

#### TextArea

```tsx
import { TextArea } from './design-system';

<TextArea
  label="메모"
  value={memo}
  onChange={setMemo}
  maxLength={200}
  rows={4}
  autoResize
/>
```

---

#### SplitTextField

PIN 입력 등 분리된 셀 입력창입니다.

```tsx
import { SplitTextField } from './design-system';

<SplitTextField length={6} value={pin} onChange={setPin} />
<SplitTextField length={4} value={pin} onChange={setPin} secureEntry />
```

---

#### SearchField

```tsx
import { SearchField } from './design-system';

<SearchField
  value={query}
  onChange={setQuery}
  onSearch={handleSearch}
  placeholder="검색어 입력"
/>
```

---

#### Slider

```tsx
import { Slider } from './design-system';

<Slider
  value={volume}
  onChange={setVolume}
  min={0}
  max={100}
  step={5}
  label="볼륨"
  showLabel
  formatLabel={v => `${v}%`}
/>
```

---

### Navigation & Selection

#### Tab

```tsx
import { Tab } from './design-system';

<Tab
  tabs={[{ label: '전체', value: 'all' }, { label: '진행 중', value: 'active' }]}
  value={activeTab}
  onChange={setActiveTab}
/>
```

---

#### SegmentedControl

```tsx
import { SegmentedControl } from './design-system';

<SegmentedControl
  options={[
    { label: '일', value: 'day' },
    { label: '주', value: 'week' },
    { label: '월', value: 'month' },
  ]}
  value={period}
  onChange={setPeriod}
  aria-label="조회 기간 선택"
/>
```

---

#### Menu

```tsx
import { Menu } from './design-system';

<Menu
  items={[
    { label: '수정', onClick: handleEdit },
    { label: '삭제', onClick: handleDelete, danger: true },
  ]}
  trigger={<IconButton icon={<MoreVertical />} label="더보기" />}
/>
```

---

### Data Display

#### List / ListRow

```tsx
import { List, ListRow, ListHeader, ListFooter } from './design-system';

<List>
  <ListHeader title="설정" description="계정 관련 설정" />
  <ListRow
    title="프로필 편집"
    description="이름, 사진 변경"
    left={<UserIcon />}
    right={<ChevronRight />}
    onClick={handleEdit}
  />
  <ListRow
    title="알림"
    right={<Switch checked={notif} onChange={setNotif} />}
    nonInteractive
  />
  <ListFooter align="center">버전 1.0.0</ListFooter>
</List>
```

---

#### ProgressBar

```tsx
import { ProgressBar } from './design-system';

<ProgressBar value={75} showLabel />
<ProgressBar value={30} color="danger" size="small" />
<ProgressBar value={100} color="success" />
```

---

#### ProgressStepper

```tsx
import { ProgressStepper } from './design-system';

<ProgressStepper
  steps={[
    { label: '주문 완료' },
    { label: '배송 준비' },
    { label: '배송 중' },
    { label: '배송 완료' },
  ]}
  currentStep={2}
/>
```

---

#### Rating

```tsx
import { Rating } from './design-system';

// 인터랙티브
<Rating value={rating} onChange={setRating} max={5} size="large" />

// 읽기 전용
<Rating value={4.5} readOnly size="small" />
```

---

#### Skeleton

```tsx
import { Skeleton } from './design-system';

// 텍스트 라인
<Skeleton width="100%" height="16px" />

// 원형 아바타
<Skeleton width={48} height={48} rounded />

// 카드
<Skeleton width="100%" height={120} rounded="12px" animation="pulse" />
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `width` | `string \| number` | `'100%'` | 너비 |
| `height` | `string \| number` | `'16px'` | 높이 |
| `rounded` | `boolean \| string` | `false` | `true`=pill, `false`=6px, 문자열=직접 지정 |
| `animation` | `'shimmer' \| 'pulse' \| 'none'` | `'shimmer'` | 애니메이션 |

---

### Feedback & Overlay

#### Toast

`ToastProvider`와 함께 `useToast` 훅을 사용합니다.

```tsx
// App.tsx — 최상단 Provider 설정
import { ToastProvider } from './design-system';
<ToastProvider><App /></ToastProvider>

// 사용할 컴포넌트
import { useToast } from './design-system';

function MyComponent() {
  const toast = useToast();

  return (
    <Button onClick={() => toast.show('저장되었습니다', { type: 'success' })}>
      저장
    </Button>
  );
}
```

| `show()` 옵션 | 타입 | 기본값 | 설명 |
|--------------|------|--------|------|
| `type` | `'default' \| 'success' \| 'error' \| 'warning'` | `'default'` | 토스트 유형 |
| `duration` | `number` | `2500` | 자동 소멸 시간 (ms) |

---

#### Tooltip

```tsx
import { Tooltip } from './design-system';

<Tooltip content="클릭하면 복사됩니다" position="top">
  <button>복사</button>
</Tooltip>

<Tooltip content="더 자세한 설명" position="bottom" delay={500}>
  <InfoIcon />
</Tooltip>
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `content` | `string` | — | 툴팁 텍스트 |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 표시 위치 |
| `delay` | `number` | `300` | 표시 지연 (ms) |

---

#### Modal

Compound Component 패턴을 사용합니다.

```tsx
import { Modal } from './design-system';

<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Overlay />
  <Modal.Content aria-labelledby="modal-title">
    <h2 id="modal-title">제목</h2>
    <p>본문 내용입니다.</p>
    <Button onClick={() => setIsOpen(false)}>닫기</Button>
  </Modal.Content>
</Modal>
```

---

#### AlertDialog / ConfirmDialog

```tsx
import { AlertDialog, ConfirmDialog } from './design-system';

// 알림 다이얼로그
<AlertDialog
  open={alertOpen}
  onClose={() => setAlertOpen(false)}
  title="알림"
  message="저장되었습니다."
/>

// 확인 다이얼로그
<ConfirmDialog
  open={confirmOpen}
  onConfirm={handleDelete}
  onCancel={() => setConfirmOpen(false)}
  title="삭제 확인"
  message="정말 삭제하시겠습니까?"
  confirmLabel="삭제"
  confirmColor="danger"
/>
```

---

#### BottomSheet

```tsx
import { BottomSheet } from './design-system';

<BottomSheet open={isOpen} onClose={() => setIsOpen(false)}>
  <BottomSheet.Handle />
  <BottomSheet.Content>
    <h3>옵션 선택</h3>
    <List>
      <ListRow title="카메라" onClick={handleCamera} />
      <ListRow title="앨범에서 선택" onClick={handleGallery} />
    </List>
  </BottomSheet.Content>
</BottomSheet>
```

---

#### BottomCTA

화면 하단 고정 CTA 영역입니다.

```tsx
import { BottomCTA } from './design-system';

// 단일 버튼
<BottomCTA.Single
  label="다음"
  onClick={handleNext}
  color="primary"
/>

// 이중 버튼
<BottomCTA.Double
  primaryLabel="확인"
  secondaryLabel="취소"
  onPrimary={handleConfirm}
  onSecondary={handleCancel}
/>
```

---

#### BottomInfo

```tsx
import { BottomInfo } from './design-system';

<BottomInfo open={isOpen} onClose={() => setIsOpen(false)}>
  <p>약관 내용...</p>
</BottomInfo>
```

---

#### Loader

```tsx
import { Loader } from './design-system';

<Loader />
<Loader size="small" />
<Loader size="large" color="#ff6b6b" />
```

---

### Navigation

#### Top

앱바/툴바 컴포넌트입니다.

```tsx
import { Top } from './design-system';
import { ArrowLeft } from 'lucide-react';

<Top
  title="설정"
  left={<IconButton icon={<ArrowLeft />} label="뒤로" onClick={goBack} />}
  right={<IconButton icon={<Settings />} label="설정" />}
/>
```

---

## Hooks

### useToast

```tsx
import { useToast } from './design-system';

const toast = useToast();
toast.show('메시지');
toast.show('성공!', { type: 'success', duration: 3000 });
toast.show('오류 발생', { type: 'error' });
```

### useDialog

```tsx
import { useDialog } from './design-system';

const dialog = useDialog();

// Alert
await dialog.alert({ title: '알림', message: '완료되었습니다.' });

// Confirm
const confirmed = await dialog.confirm({
  title: '삭제',
  message: '삭제하시겠습니까?',
  confirmLabel: '삭제',
  confirmColor: 'danger',
});
if (confirmed) handleDelete();
```

### useBottomSheet

```tsx
import { useBottomSheet } from './design-system';

const { open, close, isOpen } = useBottomSheet();

<Button onClick={open}>시트 열기</Button>
<BottomSheet open={isOpen} onClose={close}>
  ...
</BottomSheet>
```

---

## 접근성

TDS는 WCAG 2.1 AA 기준을 목표로 설계되었습니다.

### 주요 ARIA 지원

| 컴포넌트 | 적용된 ARIA |
|---------|------------|
| `Slider` | `role="slider"`, `aria-valuenow/min/max` |
| `SegmentedControl` | `role="radiogroup"`, `role="radio"`, `aria-checked` |
| `Switch` | `role="switch"`, `aria-checked` |
| `Rating` | `role="radiogroup"` 또는 `role="img"` (readOnly), `aria-label` |
| `TextField` | `aria-invalid`, `aria-describedby` (에러/도움말 연결) |
| `Tooltip` | `role="tooltip"`, `id`/`aria-describedby` 연결, 키보드 focus 지원 |
| `Modal` | `role="dialog"`, `aria-modal`, `aria-labelledby` 지원 |
| `Toast` | `aria-live="polite"`, `role="status"` |
| `Loader` | `role="status"`, `aria-label="로딩 중"` |
| `ListRow` | `tabIndex=0`, Enter/Space 키 클릭 지원 |
| `SearchField` | `aria-label`, 클리어 버튼 `aria-label` |
| `IconButton` | `aria-label` 필수 prop |

### 키보드 내비게이션

- 모든 대화형 요소는 Tab으로 포커스 가능
- `ListRow`(div): Enter/Space로 클릭 트리거
- `Tooltip`: 포커스 시 자동 표시, blur 시 자동 숨김
- `Switch`, `Checkbox`: 네이티브 input 기반으로 스페이스바 동작

### 스크린리더 권장 사항

```tsx
// IconButton: label 필수
<IconButton icon={<Heart />} label="좋아요 추가" />

// SegmentedControl: aria-label 권장
<SegmentedControl aria-label="정렬 방식 선택" options={...} />

// Modal: aria-labelledby로 제목 연결
<Modal.Content aria-labelledby="modal-title">
  <h2 id="modal-title">제목</h2>
</Modal.Content>
```

---

## 클래스명 규칙

모든 컴포넌트는 `tds-` 접두사를 사용하며 BEM 방법론을 따릅니다.

```
tds-[component]                     # Block
tds-[component]__[element]          # Element
tds-[component]--[modifier]         # Modifier
```

예시: `tds-button`, `tds-button__icon`, `tds-button--color-primary`, `tds-button--size-large`
