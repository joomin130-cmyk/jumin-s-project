import { ChevronRight } from 'lucide-react';
import { Loader } from '../design-system/components/Loader/Loader';

export function LoaderSection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Loader</span>
      </div>
      <h1 className="page-title">Loader</h1>
      <p className="page-desc">콘텐츠가 로딩 중임을 나타낼 때 사용합니다.</p>

      <div className="preview-hero">
        <Loader size="large" />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">크기 및 색상</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
              <Loader size="small" />
              <Loader size="medium" />
              <Loader size="large" />
              <Loader size="medium" color="var(--red500)" />
              <Loader size="medium" color="var(--green500)" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
