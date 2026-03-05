import { ChevronRight } from 'lucide-react';
import { Badge } from '../design-system/components/Badge/Badge';

export function BadgeSection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Badge</span>
      </div>
      <h1 className="page-title">Badge</h1>
      <p className="page-desc">새로운 정보나 상태를 강조할 때 사용하는 작은 라벨입니다.</p>

      <div className="preview-hero">
        <Badge size="large" color="blue">새로운 기능</Badge>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">크기 (Size)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="xxsmall" color="blue">99</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>xxsmall</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="xsmall" color="blue">NEW</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>xsmall</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="small" color="blue">Small</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>small</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="medium" color="blue">Medium</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>medium</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="large" color="blue">Large</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>large</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Badge size="xlarge" color="blue">XLarge</Badge>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>xlarge</span>
              </div>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">기본 형태</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge>기본</Badge>
              <Badge color="blue">Blue</Badge>
              <Badge color="red">Red</Badge>
              <Badge color="green">Green</Badge>
              <Badge size="large">Large</Badge>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">스타일 (Variant)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge variant="weak">기본 Weak</Badge>
              <Badge variant="weak" color="blue">Blue Weak</Badge>
              <Badge variant="weak" color="red">Red Weak</Badge>
              <Badge variant="weak" color="green">Green Weak</Badge>
              <Badge variant="weak" color="elephant">Elephant Weak</Badge>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
