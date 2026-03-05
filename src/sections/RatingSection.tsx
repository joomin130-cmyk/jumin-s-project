import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Rating } from '../design-system/components/Rating/Rating';

export function RatingSection() {
  const [ratingValue, setRatingValue] = useState(3);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Rating</span>
      </div>
      <h1 className="page-title">Rating</h1>
      <p className="page-desc">별점을 입력하거나 보여줄 때 사용합니다.</p>

      <div className="preview-hero">
        <Rating value={ratingValue} onChange={setRatingValue} size="large" />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">에셋 크기 및 상태</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>입력형 (Large)</p>
                <Rating value={ratingValue} onChange={setRatingValue} size="large" />
                <p style={{ color: 'var(--color-text-secondary)', marginTop: 8, fontSize: 'var(--t6-size)' }}>선택: {ratingValue}점</p>
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>조회용 (Small, ReadOnly)</p>
                <Rating value={4.5} readOnly size="small" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
