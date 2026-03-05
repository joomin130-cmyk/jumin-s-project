import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SplitTextField } from '../design-system/components/TextField/SplitTextField';

export function SplitTextFieldSection() {
  const [otpValue, setOtpValue] = useState('');

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Split TextField</span>
      </div>
      <h1 className="page-title">Split TextField</h1>
      <p className="page-desc">인증번호나 비밀번호 등 여러 자리 숫자를 분리하여 입력받을 때 사용합니다.</p>

      <div className="preview-hero">
        <SplitTextField
          label="인증번호 6자리"
          length={6}
          value={otpValue}
          onChange={setOtpValue}
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">길이 및 타입</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>인증번호 6자리</p>
                <SplitTextField
                  label="인증번호 6자리"
                  length={6}
                  value={otpValue}
                  onChange={setOtpValue}
                />
                {otpValue && (
                  <p style={{ marginTop: 8, color: 'var(--color-text-secondary)', fontSize: 'var(--st11-size)' }}>
                    입력값: {otpValue}
                  </p>
                )}
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>비밀번호 (type="password")</p>
                <SplitTextField
                  label="PIN 4자리"
                  length={4}
                  value=""
                  onChange={() => { }}
                  type="password"
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Error 상태</p>
                <SplitTextField
                  label="Error 상태"
                  length={6}
                  value="12"
                  onChange={() => { }}
                  hasError
                  errorMessage="인증번호가 올바르지 않습니다."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
