import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { Tooltip } from '../design-system/components/Tooltip/Tooltip';
import { useToast } from '../design-system/components/Toast/Toast';

export function TooltipSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Tooltip</span>
      </div>
      <h1 className="page-title">Tooltip</h1>
      <p className="page-desc">마우스를 올리거나 포커스 했을 때 부가적인 정보를 제공합니다.</p>

      <div className="preview-hero">
        <Tooltip content="도움말 메시지" position="top">
          <Button size="medium" variant="weak" color="dark">도움말</Button>
        </Tooltip>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">방향 (Position)</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 24, padding: '40px 0', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Tooltip content="위에 표시" position="top">
                <Button size="small">Top</Button>
              </Tooltip>
              <Tooltip content="아래에 표시" position="bottom">
                <Button size="small">Bottom</Button>
              </Tooltip>
              <Tooltip content="왼쪽에 표시" position="left">
                <Button size="small">Left</Button>
              </Tooltip>
              <Tooltip content="오른쪽에 표시" position="right">
                <Button size="small">Right</Button>
              </Tooltip>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
