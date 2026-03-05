import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SegmentedControl } from '../design-system/components/SegmentedControl/SegmentedControl';

export function SegmentedControlSection() {
  const [segValue, setSegValue] = useState('all');

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Segmented Control</span>
      </div>
      <h1 className="page-title">Segmented Control</h1>
      <p className="page-desc">두 개 이상의 연관된 옵션 중 하나를 선택할 때 사용합니다.</p>

      <div className="preview-hero">
        <SegmentedControl
          options={[
            { label: '전체', value: 'all' },
            { label: '입금', value: 'deposit' },
            { label: '출금', value: 'withdraw' },
          ]}
          value={segValue}
          onChange={setSegValue}
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">크기 및 상태 (Size & State)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Medium (기본)</p>
                <SegmentedControl
                  options={[
                    { label: '전체', value: 'all' },
                    { label: '입금', value: 'deposit' },
                    { label: '출금', value: 'withdraw' },
                  ]}
                  value={segValue}
                  onChange={setSegValue}
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Small</p>
                <SegmentedControl
                  size="small"
                  options={[
                    { label: '최근 1주일', value: '1w' },
                    { label: '1개월', value: '1m' },
                    { label: '3개월', value: '3m' },
                  ]}
                  value="1w"
                  onChange={() => { }}
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Disabled 상태 포함</p>
                <SegmentedControl
                  options={[
                    { label: '활성화', value: 'active' },
                    { label: '비활성화', value: 'disabled', disabled: true },
                  ]}
                  value="active"
                  onChange={() => { }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
