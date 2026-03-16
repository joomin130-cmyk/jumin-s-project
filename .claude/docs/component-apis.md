# TDS Component API Reference

> 전체 API 계약서. 컴포넌트 사용 시 이 파일을 참조.

---

## Button
```tsx
<Button
  color="primary"     // 'primary' | 'danger' | 'light' | 'dark'
  variant="fill"      // 'fill' | 'weak'
  display="inline"    // 'inline' | 'full'  — ❌ 'block' 없음
  size="medium"       // 'small' | 'medium' | 'large' | 'xlarge'
  loading={false}
  disabled={false}
  as="button"         // 'button' | 'a'
>Label</Button>
```

---

## AlertDialog
```tsx
<AlertDialog
  open={open}
  onClose={() => setOpen(false)}   // ❌ onOpenChange 아님
  title="제목"
  description="내용"
  confirmLabel="확인"
  onConfirm={() => { /* action */ }}  // 자동 닫힘 — onClose 호출 금지
/>
```

---

## ConfirmDialog
```tsx
<ConfirmDialog
  open={open}
  onClose={() => setOpen(false)}
  actionsLayout="split"   // 'split' | 'end'  — ❌ 'horizontal'/'right' 없음
  title={<ConfirmDialog.Title>제목</ConfirmDialog.Title>}
  description={<ConfirmDialog.Description>내용</ConfirmDialog.Description>}
  cancelButton={
    <ConfirmDialog.CancelButton onClick={() => {}}>취소</ConfirmDialog.CancelButton>
    // 자동 닫힘 — onClose 호출 금지
  }
  confirmButton={
    <ConfirmDialog.ConfirmButton color="danger" onClick={() => {}}>삭제</ConfirmDialog.ConfirmButton>
  }
/>
```

---

## Modal (저수준 — AlertDialog/ConfirmDialog 우선 사용)
```tsx
<Modal open={open} onOpenChange={setOpen}>
  <Modal.Overlay />
  <Modal.Content>{/* content */}</Modal.Content>
</Modal>
```

---

## TextField
```tsx
<TextField
  variant="box"          // 'box' | 'line' | 'big' | 'hero'
  label="이름"
  labelOption="sustain"  // 'sustain'(항상) | 'appear'(값 있을 때만)
  value={value}
  onChange={e => setValue(e.target.value)}
  hasError={false}
  errorMessage="오류"    // hasError=true일 때만 표시
  helpMessage="도움말"   // hasError=false일 때만 표시
  prefix={<span>₩</span>}
  suffix={<span>원</span>}
  right={<TextButton>인증</TextButton>}
  clearable={false}
  onClear={() => {}}
  type="text"            // 'password'면 눈 아이콘 자동 추가
  disabled={false}
/>
```
- `errorMessage`와 `helpMessage`는 `hasError`로 전환되며 동시에 표시되지 않음

---

## Top (Top Bar)
```tsx
// 기본형
<Top
  onBack={() => navigate(-1)}    // ← 버튼 자동 표시
  onClose={() => {}}             // X 버튼 (right prop 없을 때만)
  title={<Top.TitleParagraph>제목</Top.TitleParagraph>}
  right={<Top.RightButton onClick={fn} ariaLabel="설정"><SettingsIcon /></Top.RightButton>}
/>

// 확장형 (subtitleTop/Bottom/lower 사용 시 자동 전환)
<Top
  onBack={() => {}}
  title={<Top.TitleParagraph>제목</Top.TitleParagraph>}
  subtitleBottom={<Top.SubtitleParagraph>부제목</Top.SubtitleParagraph>}
  lower={<Top.LowerButton onClick={fn}>필터</Top.LowerButton>}
/>

// LowerCTA
lower={<Top.LowerCTA primary="확인" secondary="취소" onPrimary={fn} onSecondary={fn} />}
```

**서브컴포넌트 목록**
| 종류 | 컴포넌트 | 용도 |
|---|---|---|
| title prop | `Top.TitleParagraph` | 일반 텍스트 |
| title prop | `Top.TitleTextButton` | 클릭 가능한 타이틀 |
| title prop | `Top.TitleSelector` | ChevronDown 자동 표시 |
| subtitleTop/Bottom | `Top.SubtitleParagraph` | 일반 서브타이틀 |
| subtitleTop/Bottom | `Top.SubtitleTextButton` | 클릭 가능 |
| subtitleTop/Bottom | `Top.SubtitleSelector` | ChevronDown 자동 |
| subtitleTop/Bottom | `Top.SubtitleBadges` | 배지 묶음 |
| right prop | `Top.RightButton` | 아이콘 액션 버튼 |
| lower prop | `Top.LowerButton` | 단일 텍스트 버튼 |
| lower prop | `Top.LowerCTA` | primary/secondary 버튼 쌍 |

- `onBack` + `onClose` 동시 제공 시 `onBack`만 표시됨 → X 필요 시 `right`으로 직접 배치

---

## Tab
```tsx
<Tab defaultValue="tab1" size="large">  // size: 'small' | 'large'
  <Tab.List fluid ariaLabel="섹션">
    <Tab.Item value="tab1">탭 1</Tab.Item>
    <Tab.Item value="tab2" disabled>탭 2</Tab.Item>
  </Tab.List>
  <Tab.Panel value="tab1">내용 1</Tab.Panel>
  <Tab.Panel value="tab2">내용 2</Tab.Panel>
</Tab>
```

---

## Menu
```tsx
// ⚠️ lucide-react도 Menu export → alias 필수
import { Menu } from './design-system';
import { Menu as MenuIcon } from 'lucide-react';

<Menu
  trigger={<div>트리거</div>}    // ❌ Menu.Trigger 없음
  placement="bottom-start"       // 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
>
  <Menu.Item onClick={fn} selected={false} disabled={false} icon={<Icon />} destructive={false}>
    항목
  </Menu.Item>
  <Menu.Divider />
</Menu>
```
- `Menu.Trigger`, `Menu.List` **없음** — 항목 클릭 시 자동 닫힘

---

## BottomSheet
```tsx
// ⚠️ prop 이름: open (BottomInfo는 isOpen)
const { isOpen, open, close } = useBottomSheet();

<BottomSheet open={isOpen} onClose={close}>
  <BottomSheet.Handle />
  <BottomSheet.Content className="" style={{}}>
    {/* 자유 콘텐츠 */}
  </BottomSheet.Content>
</BottomSheet>
```
- 배경 클릭 시 `onClose` 자동 호출

---

## BottomInfo
```tsx
// ⚠️ prop 이름: isOpen (BottomSheet는 open)
<BottomInfo
  isOpen={isOpen}
  onClose={() => {}}
  title="안내 제목"
  description="설명 텍스트"
  closable={true}           // X 버튼 표시
  closeOnBackdrop={true}
>
  {/* 선택적 커스텀 바디 */}
</BottomInfo>
```

---

## BottomCTA
```tsx
// ⚠️ compound component — <BottomCTA /> 단독 사용 불가
<BottomCTA.Single
  label="다음"
  onClick={fn}
  color="primary"   // 'primary' | 'dark' | 'danger'
  disabled={false}
  loading={false}
  fixed={true}      // position:fixed
/>

<BottomCTA.Double
  primaryLabel="확인"   secondaryLabel="취소"
  onPrimary={fn}        onSecondary={fn}
  primaryColor="primary"
  primaryDisabled={false}
  primaryLoading={false}
  fixed={true}
/>
```

---

## Badge
```tsx
<Badge
  variant="fill"    // 'fill' | 'weak'
  size="medium"     // 'xxsmall' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'
  color="blue"      // 'blue' | 'teal' | 'green' | 'red' | 'yellow' | 'elephant'
>NEW</Badge>
```

---

## Checkbox
```tsx
// ⚠️ compound component — <Checkbox /> 단독 사용 불가
<Checkbox.Circle
  checked={isChecked}
  onChange={(checked) => setIsChecked(checked)}  // boolean 인자 (ChangeEvent 아님)
  disabled={false}
  size={24}             // px
  inputType="checkbox"  // 'checkbox' | 'radio'
/>
<Checkbox.Line checked={isChecked} onChange={(v) => setIsChecked(v)} size={24} />
```
- 비제어 모드: `checked` 미지정 + `defaultChecked` 사용
- `disabled` 시 클릭하면 shake 애니메이션

---

## Switch
```tsx
// ⚠️ 완전 제어 — checked + onChange 필수
<Switch
  checked={isOn}
  onChange={(checked) => setIsOn(checked)}  // boolean 인자 (ChangeEvent 아님)
  size="medium"   // 'small' | 'medium' | 'large'
  disabled={false}
  label="알림 허용"
/>
```

---

## SegmentedControl
```tsx
<SegmentedControl
  options={[
    { label: '전체', value: 'all' },
    { label: '완료', value: 'done', disabled: true },
  ]}
  value={selected}
  onChange={(value) => setSelected(value)}
  size="medium"   // 'small' | 'medium'
  aria-label="상태 필터"
/>
```

---

## ListRow
```tsx
// ⚠️ props: contents/subTitle (title/description 아님)
<ListRow
  contents="항목 이름"
  subTitle="부가 설명"
  left={<ListRow.AssetIcon shape="squircle" size={40}><Icon /></ListRow.AssetIcon>}
  right={<Switch ... />}
  withArrow={false}
  verticalPadding="medium"  // 'small' | 'medium' | 'large' | 'xlarge'
  nonInteractive={false}    // right에 인터랙티브 요소 있을 때 true
  onClick={fn}
/>

<ListRow.AssetImage src="..." shape="squircle" size={40} />
<ListRow.AssetText size={40}>AB</ListRow.AssetText>

<ListRow.Texts
  label="주 텍스트"
  description="보조"
  caption="캡션"
  layout="2RowTypeA"  // '1RowTypeA'|'1RowTypeB'|'2RowTypeA'~'D'|'3RowTypeA'~'C'
  align="left"        // 'left' | 'right'
/>
```

---

## ListHeader / ListFooter
```tsx
// ⚠️ ListHeader: title prop (label 아님)
<ListHeader
  title="섹션"
  description="부가 설명"
  rightAction={<TextButton>전체보기</TextButton>}
/>

// ⚠️ ListFooter: children (label prop 없음)
<ListFooter align="left">  {/* 'left' | 'center' | 'right' */}
  주의사항
</ListFooter>
```

### List 패딩 통일
```tsx
// 부모에 CSS 변수 한 줄로 ListRow/Header/Footer 좌측 패딩 동기화
<div style={{ '--tds-list-padding-h': '16px' } as React.CSSProperties}>
  <ListHeader title="섹션" />
  <ListRow contents="항목" withArrow />
</div>
```

---

## NumberStepper
```tsx
<NumberStepper
  value={count}
  onChange={setCount}
  min={0}   max={10}   step={1}
  variant="field"      // 'field'(테두리 박스) | 'standalone'(원형 버튼)
  size="medium"        // 'small' | 'medium' | 'large'
  disabled={false}
/>
```

---

## Tooltip
```tsx
// ⚠️ content는 string만 (ReactNode 불가), children은 단일 ReactElement
<Tooltip content="설명" position="top" delay={300}>
  <IconButton>...</IconButton>
</Tooltip>
```
- 모바일에서는 hover 없음 — 실사용 시 주의

---

## Skeleton
```tsx
<Skeleton width="120px" height="16px" />
<Skeleton width={40} height={40} rounded />          // rounded=true → pill
<Skeleton width="100%" height="120px" rounded="var(--radius-card)" />
<Skeleton animation="shimmer" />  // 'shimmer' | 'pulse' | 'none'
```

---

## Loader
```tsx
<Loader
  size="medium"  // 'small'(20px) | 'medium'(32px) | 'large'(48px)
  color="var(--color-primary)"  // 미지정 시 --color-primary 자동
/>
```
