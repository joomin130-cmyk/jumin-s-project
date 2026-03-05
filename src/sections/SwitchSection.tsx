import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Switch } from '../design-system/components/Switch/Switch';

export function SwitchSection() {
  const [switchOn, setSwitchOn] = useState(false);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Switch</span>
      </div>
      <h1 className="page-title">Switch</h1>
      <p className="page-desc">설정을 켜고 끄는 토글 스위치입니다.</p>

      <div className="preview-hero">
        <Switch checked={switchOn} onChange={setSwitchOn} label={switchOn ? '켜짐' : '꺼짐'} />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다양한 옵션</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Switch checked={switchOn} onChange={setSwitchOn} label={switchOn ? '켜짐' : '꺼짐'} />
              <Switch checked={true} onChange={() => { }} size="small" label="Small (켜짐)" />
              <Switch checked={false} onChange={() => { }} size="large" label="Large (꺼짐)" />
              <Switch checked={true} onChange={() => { }} disabled label="비활성화" />
              <Switch checked={true} onChange={() => { }} hasTouchEffect={false} label="Touch Effect 없음" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
