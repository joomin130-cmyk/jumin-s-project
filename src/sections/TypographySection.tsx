import { ChevronRight } from 'lucide-react';

export function TypographySection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Typography</span>
      </div>
      <h1 className="page-title">Typography</h1>
      <p className="page-desc">TDS 모바일 텍스트 스케일 및 타이포그래피 시스템입니다.</p>

      <section className="usage-section">
        <h2 className="usage-section__title">Main (t1–t7)</h2>
        <div className="preview-frame preview-frame--white">
          {[1, 2, 3, 4, 5, 6, 7].map(n => (
            <p key={n} className={`typography-t${n}`}>t{n} — 토스 디자인 시스템 텍스트 스케일</p>
          ))}
        </div>
      </section>

      <section className="usage-section" style={{ marginTop: 40 }}>
        <h2 className="usage-section__title">Sub (st1–st13)</h2>
        <div className="preview-frame preview-frame--white">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(n => (
              <p key={n} className={`typography-st${n}`} style={{ margin: 0 }}>
                st{n} — 서브 타이포그래피 스케일 예시
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
