import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { ProgressBar } from '../design-system/components/ProgressBar/ProgressBar';

export function ProgressBarSection() {
  const [progress, setProgress] = useState(65);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Progress Bar</span>
      </div>
      <h1 className="page-title">Progress Bar</h1>
      <p className="page-desc">진행률이나 작업의 도달 정도를 시각적으로 보여줍니다.</p>

      <div className="preview-hero">
        <ProgressBar value={progress} showLabel />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">변형 및 제어</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <ProgressBar value={progress} showLabel />
              <ProgressBar value={40} color="danger" size="small" />
              <ProgressBar value={80} color="success" size="large" />
              <ProgressBar value={60} color="warning" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
              <Button size="small" variant="weak" color="dark" onClick={() => setProgress(p => Math.max(0, p - 10))}>-10</Button>
              <Button size="small" variant="weak" color="dark" onClick={() => setProgress(p => Math.min(100, p + 10))}>+10</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
