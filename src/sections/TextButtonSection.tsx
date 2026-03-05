import { ChevronRight } from 'lucide-react';
import { TextButton } from '../design-system/components/TextButton/TextButton';
import { useToast } from '../design-system/components/Toast/Toast';

export function TextButtonSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Text Button</span>
      </div>
      <h1 className="page-title">Text Button</h1>
      <p className="page-desc">텍스트로만 이루어진 버튼으로, 보조적인 액션에 주로 사용합니다.</p>

      <div className="preview-hero">
        <TextButton>텍스트 버튼</TextButton>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다양한 옵션</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
              <TextButton>전체보기</TextButton>
              <TextButton color="dark">더 알아보기</TextButton>
              <TextButton color="secondary" size="small">자세히</TextButton>
              <TextButton underline>약관 보기</TextButton>
              <TextButton disabled>비활성화</TextButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
