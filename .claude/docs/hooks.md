# TDS Hooks Reference

---

## useToast

```tsx
const toast = useToast();

toast.show('메시지', {
  type: 'default' | 'success' | 'error' | 'warning',
  position: 'top' | 'bottom',
  duration: 3000,  // ms
});
```

- `ToastProvider`를 앱 루트에 배치해야 `useToast` 동작

---

## useDialog

명령형(async/await)으로 다이얼로그를 제어. 사용자 선택을 `Promise<boolean>`으로 반환.

```tsx
const { dialogState, confirm, alert, closeDialog } = useDialog();

// 확인/취소
const handleDelete = async () => {
  const ok = await confirm({
    title: '정말 삭제할까요?',
    description: '되돌릴 수 없습니다.',
    confirmLabel: '삭제',
    cancelLabel: '취소',
    destructive: true,   // 확인 버튼 danger 색상
  });
  if (ok) deleteItem();
};

// 단순 알림 (확인만)
await alert({ title: '저장되었습니다.' });

// AlertDialog에 연결 (수동)
<AlertDialog
  open={dialogState.isOpen}
  onClose={() => closeDialog(false)}
  title={dialogState.title}
  description={dialogState.description}
  confirmLabel={dialogState.confirmLabel ?? '확인'}
  onConfirm={() => closeDialog(true)}
/>
```

⚠️ `useDialog`는 UI를 렌더하지 않음 — `dialogState`를 AlertDialog/ConfirmDialog에 직접 연결해야 함

---

## useBottomSheet

```tsx
const { isOpen, open, close, toggle, bottomSheetProps } = useBottomSheet();

// 방법 1: props 스프레드
<BottomSheet {...bottomSheetProps}>
  <BottomSheet.Handle />
  <BottomSheet.Content>...</BottomSheet.Content>
</BottomSheet>

// 방법 2: 개별 연결
<BottomSheet open={isOpen} onClose={close}>
  ...
</BottomSheet>
```

- `bottomSheetProps` = `{ open: isOpen, onClose: close, closeOnBackdrop: true }`
- `useBottomSheet({ closeOnBackdrop: false })` 로 배경 클릭 닫기 비활성화 가능
