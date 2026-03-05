import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { NumberStepper } from '../design-system/index';

export function NumberStepperSection() {
  // Hero
  const [heroValue, setHeroValue] = useState(3);

  // Field variant
  const [fieldSm, setFieldSm] = useState(3);
  const [fieldMd, setFieldMd] = useState(5);
  const [fieldLg, setFieldLg] = useState(8);

  // Standalone variant
  const [standaloneSmall, setStandaloneSmall] = useState(2);
  const [standaloneMedium, setStandaloneMedium] = useState(4);
  const [standaloneLarge, setStandaloneLarge] = useState(8);

  // Edge cases
  const [atMin, setAtMin] = useState(0);
  const [atMax, setAtMax] = useState(10);
  const [byFive, setByFive] = useState(15);

  return (
    <div className="page-content">
      {/* Breadcrumb & Header */}
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Number Stepper</span>
      </div>
      <h1 className="page-title">Number Stepper</h1>
      <p className="page-desc">키보드 없이 버튼으로 정수를 증감할 때 사용해요.</p>

      {/* Hero Preview */}
      <div className="preview-hero">
        <NumberStepper
          value={heroValue}
          onChange={setHeroValue}
          min={0}
          max={10}
          variant="standalone"
          size="large"
        />
      </div>

      {/* Usage Section */}
      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        {/* Field variant */}
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Field</h3>
          <p className="usage-subsection__desc">
            테두리 박스 안에 −/숫자/+ 가 들어가는 TextField 스타일입니다.
            수량이 폼의 일부일 때 또는 다른 입력 필드와 나란히 배치될 때 적합해요.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>small</span>
                <NumberStepper value={fieldSm} onChange={setFieldSm} min={0} max={20} variant="field" size="small" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>medium</span>
                <NumberStepper value={fieldMd} onChange={setFieldMd} min={0} max={20} variant="field" size="medium" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>large</span>
                <NumberStepper value={fieldLg} onChange={setFieldLg} min={0} max={20} variant="field" size="large" />
              </div>
            </div>
          </div>
        </div>

        {/* Standalone variant */}
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Standalone</h3>
          <p className="usage-subsection__desc">
            원형 버튼과 숫자가 독립적으로 배치되는 수량 선택 카운터입니다.
            쇼핑 카트나 좌석 선택처럼 수량 조절이 주요 액션일 때 적합해요.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>small</span>
                <NumberStepper value={standaloneSmall} onChange={setStandaloneSmall} min={0} max={20} variant="standalone" size="small" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>medium</span>
                <NumberStepper value={standaloneMedium} onChange={setStandaloneMedium} min={0} max={20} variant="standalone" size="medium" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 52 }}>large</span>
                <NumberStepper value={standaloneLarge} onChange={setStandaloneLarge} min={0} max={20} variant="standalone" size="large" />
              </div>
            </div>
          </div>
        </div>

        {/* Min / Max */}
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Min / Max</h3>
          <p className="usage-subsection__desc">
            <code>min</code>에 도달하면 − 버튼이, <code>max</code>에 도달하면 + 버튼이 비활성화됩니다.
            값은 항상 범위 안으로 clamp되어 반환돼요.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 80 }}>min=0 도달</span>
                <NumberStepper value={atMin} onChange={setAtMin} min={0} max={10} variant="field" size="medium" />
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>min=0, max=10</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 80 }}>max=10 도달</span>
                <NumberStepper value={atMax} onChange={setAtMax} min={0} max={10} variant="field" size="medium" />
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>min=0, max=10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step */}
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Step</h3>
          <p className="usage-subsection__desc">
            <code>step</code> prop으로 한 번에 증감할 단위를 설정할 수 있습니다.
            기본값은 <code>1</code>이며 양의 정수면 모두 사용 가능해요.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <NumberStepper
                value={byFive}
                onChange={setByFive}
                min={0}
                max={50}
                step={5}
                variant="standalone"
                size="medium"
              />
              <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
                step=5, min=0, max=50
              </span>
            </div>
          </div>
        </div>

        {/* Disabled */}
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">Disabled</h3>
          <p className="usage-subsection__desc">
            <code>disabled</code>가 true이면 모든 인터랙션이 비활성화됩니다.
          </p>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 72 }}>field</span>
                <NumberStepper value={7} onChange={() => {}} variant="field" size="medium" disabled />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', width: 72 }}>standalone</span>
                <NumberStepper value={7} onChange={() => {}} variant="standalone" size="medium" disabled />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interface Section */}
      <section className="usage-section" style={{ marginTop: 64 }}>
        <h2 className="usage-section__title">인터페이스</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">NumberStepperProps</h3>
          <div className="props-table-wrap">
            <table className="props-table">
              <thead>
                <tr>
                  <th>이름</th>
                  <th>타입</th>
                  <th>기본값</th>
                  <th>설명</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="prop-name">value</td>
                  <td className="prop-type">number</td>
                  <td className="prop-default">-</td>
                  <td>현재 값 (필수, 완전 controlled)</td>
                </tr>
                <tr>
                  <td className="prop-name">onChange</td>
                  <td className="prop-type">(value: number) =&gt; void</td>
                  <td className="prop-default">-</td>
                  <td>값 변경 시 호출. 새 숫자 값을 인자로 전달 (필수)</td>
                </tr>
                <tr>
                  <td className="prop-name">min</td>
                  <td className="prop-type">number</td>
                  <td className="prop-default">0</td>
                  <td>최솟값. 이 값에서 − 버튼이 비활성화됨</td>
                </tr>
                <tr>
                  <td className="prop-name">max</td>
                  <td className="prop-type">number</td>
                  <td className="prop-default">100</td>
                  <td>최댓값. 이 값에서 + 버튼이 비활성화됨</td>
                </tr>
                <tr>
                  <td className="prop-name">step</td>
                  <td className="prop-type">number</td>
                  <td className="prop-default">1</td>
                  <td>버튼 클릭 시 증감 단위</td>
                </tr>
                <tr>
                  <td className="prop-name">variant</td>
                  <td className="prop-type">'field' | 'standalone'</td>
                  <td className="prop-default">'field'</td>
                  <td>레이아웃 스타일. field는 테두리 박스, standalone은 원형 분리 버튼</td>
                </tr>
                <tr>
                  <td className="prop-name">size</td>
                  <td className="prop-type">'small' | 'medium' | 'large'</td>
                  <td className="prop-default">'medium'</td>
                  <td>컴포넌트 크기</td>
                </tr>
                <tr>
                  <td className="prop-name">disabled</td>
                  <td className="prop-type">boolean</td>
                  <td className="prop-default">false</td>
                  <td>true이면 모든 인터랙션 비활성화</td>
                </tr>
                <tr>
                  <td className="prop-name">className</td>
                  <td className="prop-type">string</td>
                  <td className="prop-default">''</td>
                  <td>추가 CSS 클래스</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
