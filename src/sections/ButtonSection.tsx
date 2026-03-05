import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';

export function ButtonSection() {
  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Button</span>
      </div>
      <h1 className="page-title">Button</h1>
      <p className="page-desc">사용자의 액션을 유도하거나 실행을 확정할 때 사용합니다.</p>

      <div className="preview-hero">
        <Button size="large">버튼</Button>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">크기 (Size)</h3>
          <p className="usage-subsection__desc">
            화면 내 중요도와 영역에 따라 버튼의 크기를 선택합니다. Small, Medium, Large, XLarge 4가지 크기를 제공합니다.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
              <Button size="xlarge">XLarge</Button>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">색상 & 스타일 (Color & Variant)</h3>
          <p className="usage-subsection__desc">
            버튼의 성격에 따라 색상(Primary, Dark, Danger)과 스타일(Fill, Weak)을 조합하여 사용합니다.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button color="primary">Primary</Button>
              <Button color="dark">Dark</Button>
              <Button color="danger">Danger</Button>
              <Button variant="weak" color="primary">Weak Primary</Button>
              <Button variant="weak" color="dark">Weak Dark</Button>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">상태 (State)</h3>
          <p className="usage-subsection__desc">
            진행 중이거나 비활성화된 컴포넌트 내부에서 사용할 수 있습니다.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">디스플레이 (Display)</h3>
          <p className="usage-subsection__desc">
            버튼의 너비를 내용에 맞출지(inline), 부모 너비에 꽉 채울지(full) 결정합니다.
          </p>
          <div className="preview-frame">
            <Button display="full">Full width</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
