import { ChevronRight } from 'lucide-react';
import { BottomCTA } from '../design-system/components/BottomCTA/BottomCTA';
import { useToast } from '../design-system/components/Toast/Toast';

export function BottomCTASection() {
  const toast = useToast();

  return (
    <div className="page-content" style={{ position: 'relative', minHeight: '80vh' }}>
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Bottom CTA</span>
      </div>
      <h1 className="page-title">Bottom CTA</h1>
      <p className="page-desc">화면 하단에 고정되어 사용자의 주요 액션을 유도하는 버튼 영역입니다.</p>

      <div className="preview-hero">
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px' }}>
          미리보기 내에서는 <code>fixed=&#123;false&#125;</code> 상태로 렌더링 됩니다.
        </p>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Single / Double</h3>
          <div className="preview-frame" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div>
              <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>단일 버튼 (Single)</p>
              <div style={{ position: 'relative', padding: '0 24px', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <BottomCTA.Single
                  label="송금하기"
                  fixed={false}
                  onClick={() => toast.show('송금하기 클릭')}
                />
              </div>
            </div>
            <div>
              <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>복수 버튼 (Double)</p>
              <div style={{ position: 'relative', padding: '0 24px', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <BottomCTA.Double
                  primaryLabel="확인"
                  secondaryLabel="취소"
                  fixed={false}
                  onPrimary={() => toast.show('확인 클릭', { type: 'success' })}
                  onSecondary={() => toast.show('취소 클릭')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
