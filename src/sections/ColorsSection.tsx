import { ChevronRight } from 'lucide-react';

export function ColorsSection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Colors</span>
      </div>
      <h1 className="page-title">Colors</h1>
      <p className="page-desc">TDS 모바일 디자인 시스템의 기본 색상 팔레트입니다.</p>

      <section className="usage-section">
        <h2 className="usage-section__title">색상 팔레트</h2>
        <div className="color-grid">
          {['blue', 'red', 'green', 'orange', 'grey'].map((colorName) => (
            <div key={colorName} className="color-column">
              <div className="color-swatch-title typography-t6 font-weight-semibold">{colorName}</div>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((weight) => (
                <div key={`${colorName}${weight}`} className="color-swatch"
                  style={{ backgroundColor: `var(--${colorName}${weight})` }}>
                  <span className="typography-t7">{weight}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
