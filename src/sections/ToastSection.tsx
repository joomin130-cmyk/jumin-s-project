import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { useToast, type ToastPosition } from '../design-system/components/Toast/Toast';

interface ToastSectionProps {
  toastPosition: ToastPosition;
  onToastPositionChange: (pos: ToastPosition) => void;
}

export function ToastSection({ toastPosition, onToastPositionChange }: ToastSectionProps) {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Toast</span>
      </div>
      <h1 className="page-title">Toast</h1>
      <p className="page-desc">작업에 대한 간단한 피드백을 화면 상단에 잠깐 보여줍니다.</p>

      <div className="preview-hero">
        <Button size="medium" onClick={() => toast.show('기본 알림 메시지')}>토스트 띄우기</Button>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">상태별 알림 (Type)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button size="small" onClick={() => toast.show('기본 알림 메시지')}>Default</Button>
              <Button size="small" color="primary" onClick={() => toast.show('성공!', { type: 'success' })}>Success</Button>
              <Button size="small" color="danger" onClick={() => toast.show('오류 발생', { type: 'error' })}>Error</Button>
              <Button size="small" variant="weak" color="dark" onClick={() => toast.show('주의하세요', { type: 'warning' })}>Warning</Button>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">위치 (Position)</h3>
          <div className="preview-frame">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, width: 252 }}>
              {(['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] as ToastPosition[]).map(pos => (
                <button
                  key={pos}
                  onClick={() => { onToastPositionChange(pos); toast.show(`위치: ${pos}`, { type: 'success' }); }}
                  style={{
                    padding: '8px 4px',
                    borderRadius: 8,
                    border: `1.5px solid ${toastPosition === pos ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    background: toastPosition === pos ? 'var(--color-primary-weak)' : 'transparent',
                    color: toastPosition === pos ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    fontSize: 11,
                    fontWeight: toastPosition === pos ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    lineHeight: 1.4,
                  }}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
