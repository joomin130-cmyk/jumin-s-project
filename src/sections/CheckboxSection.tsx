import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Checkbox } from '../design-system/components/Checkbox/Checkbox';

export function CheckboxSection() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Checkbox</span>
      </div>
      <h1 className="page-title">Checkbox</h1>
      <p className="page-desc">여러 옵션 중 하나 이상을 선택할 때 사용합니다.</p>

      <div className="preview-hero">
        <Checkbox.Circle checked={checked} onChange={setChecked} />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">종류 및 크기 (Type & Size)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', margin: 0 }}>Circle (원형)</p>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Checkbox.Circle checked={checked} onChange={setChecked} />
                  <span className="typography-t5">기본 (24px)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Checkbox.Circle checked={checked} onChange={setChecked} size={32} />
                  <span className="typography-t5">크게 (32px)</span>
                </label>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', margin: 0 }}>Line (선형)</p>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Checkbox.Line checked={checked} onChange={setChecked} />
                  <span className="typography-t5">기본 (24px)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Checkbox.Line checked={checked} onChange={setChecked} size={32} />
                  <span className="typography-t5">크게 (32px)</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">상태 (State)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Checkbox.Circle checked={checked} onChange={setChecked} />
                <span className="typography-t5">토스 이용약관 동의</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Checkbox.Circle checked={false} onChange={() => { }} />
                <span className="typography-t5">선택 해제된 항목</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'not-allowed' }}>
                <Checkbox.Circle checked={true} onChange={() => { }} disabled />
                <span className="typography-t5" style={{ opacity: 0.4 }}>비활성화</span>
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
