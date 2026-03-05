import { ChevronRight } from 'lucide-react';
import { Skeleton } from '../design-system/components/Skeleton/Skeleton';

export function SkeletonSection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Skeleton</span>
      </div>
      <h1 className="page-title">Skeleton</h1>
      <p className="page-desc">콘텐츠가 로딩되기 전 자리표시자로 사용합니다.</p>

      <div className="preview-hero" style={{ flexDirection: 'column', gap: 12, alignItems: 'stretch' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Skeleton width={48} height={48} rounded />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Skeleton height={16} width="60%" />
            <Skeleton height={12} width="40%" />
          </div>
        </div>
        <Skeleton height={120} />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">조합 예시</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Skeleton width={48} height={48} rounded />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Skeleton height={16} width="60%" />
                  <Skeleton height={12} width="40%" />
                </div>
              </div>
              <Skeleton height={120} />
              <div style={{ display: 'flex', gap: 12 }}>
                <Skeleton width={80} height={80} rounded="12px" />
                <Skeleton width={80} height={80} rounded="12px" animation="pulse" />
                <Skeleton width={80} height={80} rounded="12px" animation="none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
