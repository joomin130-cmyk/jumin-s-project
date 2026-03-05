import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { AlertDialog, ConfirmDialog } from '../design-system/components/Dialog/Dialog';
import { useToast } from '../design-system/components/Toast/Toast';

export function DialogSection() {
  const toast = useToast();
  const [alertOpen, setAlertOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmRightOpen, setConfirmRightOpen] = useState(false);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Dialog</span>
      </div>
      <h1 className="page-title">Dialog</h1>
      <p className="page-desc">사용자에게 중요한 정보를 전달하거나 확인을 요청할 때 사용합니다.</p>

      <div className="preview-hero">
        <div style={{ display: 'flex', gap: 12 }}>
          <Button onClick={() => setAlertOpen(true)}>AlertDialog</Button>
          <Button variant="weak" color="danger" onClick={() => setConfirmOpen(true)}>ConfirmDialog</Button>
        </div>
        <AlertDialog
          open={alertOpen}
          onClose={() => setAlertOpen(false)}
          title="알림"
          description="처리가 완료되었습니다."
          onConfirm={() => toast.show('확인 완료!', { type: 'success' })}
        />
        <ConfirmDialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title={<ConfirmDialog.Title>삭제하시겠습니까?</ConfirmDialog.Title>}
          description={<ConfirmDialog.Description>이 작업은 되돌릴 수 없습니다.</ConfirmDialog.Description>}
          cancelButton={<ConfirmDialog.CancelButton>취소</ConfirmDialog.CancelButton>}
          confirmButton={
            <ConfirmDialog.ConfirmButton
              color="danger"
              onClick={() => toast.show('삭제되었습니다.', { type: 'error' })}
            >
              삭제하기
            </ConfirmDialog.ConfirmButton>
          }
        />
        <ConfirmDialog
          open={confirmRightOpen}
          onClose={() => setConfirmRightOpen(false)}
          actionsLayout="end"
          title={<ConfirmDialog.Title>저장하시겠습니까?</ConfirmDialog.Title>}
          description={<ConfirmDialog.Description>변경된 내용을 저장합니다.</ConfirmDialog.Description>}
          cancelButton={<ConfirmDialog.CancelButton>취소</ConfirmDialog.CancelButton>}
          confirmButton={
            <ConfirmDialog.ConfirmButton
              onClick={() => toast.show('저장되었습니다.', { type: 'success' })}
            >
              저장
            </ConfirmDialog.ConfirmButton>
          }
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다이얼로그 종류</h3>
          <div className="preview-frame">
            <p style={{ color: 'var(--color-text)', fontSize: '15px', lineHeight: 1.6, marginBottom: 16 }}>
              버튼을 클릭하여 다이얼로그를 띄워보세요. <code>AlertDialog</code>는 단일 액션을, <code>ConfirmDialog</code>는 두 가지 액션을 제공합니다.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button onClick={() => setAlertOpen(true)}>AlertDialog</Button>
              <Button variant="weak" color="danger" onClick={() => setConfirmOpen(true)}>ConfirmDialog</Button>
            </div>
          </div>
        </div>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">액션 레이아웃 (actionsLayout)</h3>
          <div className="preview-frame">
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', lineHeight: 1.6, marginBottom: 16 }}>
              <code>actionsLayout="end"</code>: 버튼이 오른쪽 정렬되며 콘텐츠 너비만큼만 차지합니다. <code>actionsLayout="split"</code>(기본): 두 버튼이 전체 너비를 균등 분할합니다.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button size="small" onClick={() => setConfirmOpen(true)}>split (기본)</Button>
              <Button size="small" variant="weak" color="dark" onClick={() => setConfirmRightOpen(true)}>end</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
