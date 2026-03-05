import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Slider } from '../design-system/components/Slider/Slider';

export function SliderSection() {
  const [sliderValue, setSliderValue] = useState(40);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Slider</span>
      </div>
      <h1 className="page-title">Slider</h1>
      <p className="page-desc">주어진 범위 내에서 특정 값을 선택할 때 사용합니다.</p>

      <div className="preview-hero">
        <Slider
          label="이체 한도"
          value={sliderValue}
          onChange={setSliderValue}
          min={0}
          max={100}
          step={10}
          showLabel
          formatLabel={v => `${v}만원`}
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다양한 옵션</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <Slider
                label="이체 한도"
                value={sliderValue}
                onChange={setSliderValue}
                min={0}
                max={100}
                step={10}
                showLabel
                formatLabel={v => `${v}만원`}
              />
              <Slider
                label="이자율"
                value={3.5}
                onChange={() => { }}
                min={0}
                max={10}
                step={0.5}
                showLabel
                formatLabel={v => `${v}%`}
              />
              <Slider label="비활성화" value={50} onChange={() => { }} disabled showLabel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
