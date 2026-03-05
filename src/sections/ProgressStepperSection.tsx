import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { ProgressStepper } from '../design-system/components/ProgressStepper/ProgressStepper';

export function ProgressStepperSection() {
  const [stepperStep, setStepperStep] = useState(1);

  return (
    <div className="page-content">
      {/* Breadcrumb & Header */}
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Progress Stepper</span>
      </div>
      <h1 className="page-title">Progress Stepper</h1>
      <p className="page-desc">진행 중인 작업의 단계를 표시할 때 사용해요.</p>

      {/* Hero Preview */}
      <div className="preview-hero">
        <ProgressStepper
          orientation="horizontal"
          currentStep={stepperStep}
          steps={[
            { label: '본인 확인' },
            { label: '계좌 연결' },
            { label: '한도 설정' },
            { label: '완료' },
          ]}
        />
      </div>

      {/* Usage Section */}
      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">가로형 (Horizontal)</h3>
          <p className="usage-subsection__desc">
            좌우로 진행되는 기본 형태의 스텝퍼입니다. 단계 수가 적고 설명이 짧을 때 적합해요.
          </p>
          <div className="preview-frame">
            <ProgressStepper
              orientation="horizontal"
              currentStep={stepperStep}
              steps={[
                { label: '본인 확인' },
                { label: '계좌 연결' },
                { label: '한도 설정' },
                { label: '완료' },
              ]}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'center' }}>
              <Button size="small" variant="weak" color="dark" onClick={() => setStepperStep(s => Math.max(0, s - 1))}>이전</Button>
              <Button size="small" color="primary" onClick={() => setStepperStep(s => Math.min(3, s + 1))}>다음</Button>
            </div>
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">세로형 (Vertical)</h3>
          <p className="usage-subsection__desc">
            위아래로 진행되는 형태의 스텝퍼입니다. 각 단계마다 긴 설명이 필요할 때 사용해요.
          </p>
          <div className="preview-frame">
            <ProgressStepper
              orientation="vertical"
              currentStep={stepperStep}
              steps={[
                { label: '신청서 작성', description: '기본 정보를 입력하세요' },
                { label: '서류 제출', description: '필요 서류를 첨부하세요' },
                { label: '심사 중', description: '1–3 영업일 소요' },
                { label: '승인 완료' },
              ]}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
              <Button size="small" variant="weak" color="dark" onClick={() => setStepperStep(s => Math.max(0, s - 1))}>이전</Button>
              <Button size="small" color="primary" onClick={() => setStepperStep(s => Math.min(3, s + 1))}>다음</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Interface Section */}
      <section className="usage-section" style={{ marginTop: 64 }}>
        <h2 className="usage-section__title">인터페이스</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">ProgressStepperProps</h3>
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
                  <td className="prop-name">steps</td>
                  <td className="prop-type">StepType[]</td>
                  <td className="prop-default">-</td>
                  <td>스텝의 라벨과 설명을 정의하는 배열</td>
                </tr>
                <tr>
                  <td className="prop-name">currentStep</td>
                  <td className="prop-type">number</td>
                  <td className="prop-default">0</td>
                  <td>현재 활성화된 스텝 인덱스</td>
                </tr>
                <tr>
                  <td className="prop-name">orientation</td>
                  <td className="prop-type">'horizontal' | 'vertical'</td>
                  <td className="prop-default">'horizontal'</td>
                  <td>스텝퍼의 진행 방향</td>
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
