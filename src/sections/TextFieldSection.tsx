import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { TextField } from '../design-system/components/TextField/TextField';
import { TextArea } from '../design-system/components/TextField/TextArea';

export function TextFieldSection() {
  const [inputValue, setInputValue] = useState('');
  const [bigInputValue, setBigInputValue] = useState('');
  const [heroInputValue, setHeroInputValue] = useState('');
  const [prefixInputValue, setPrefixInputValue] = useState('');
  const [textAreaValue, setTextAreaValue] = useState('');

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Text Field</span>
      </div>
      <h1 className="page-title">Text Field</h1>
      <p className="page-desc">텍스트를 입력받을 때 사용하는 기본 필드입니다.</p>

      <div className="preview-hero">
        <TextField
          label="이름"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="김토스"
          helpMessage="실명을 입력해주세요."
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다양한 스타일 및 형태</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Box (기본)</p>
                <TextField
                  label="이름"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="김토스"
                  helpMessage="실명을 입력해주세요."
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>labelOption="appear"</p>
                <TextField
                  label="이메일"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="example@toss.im"
                  labelOption="appear"
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Prefix / Suffix</p>
                <TextField
                  label="금액"
                  value={prefixInputValue}
                  onChange={(e) => setPrefixInputValue(e.target.value)}
                  placeholder="0"
                  prefix={<span style={{ color: 'var(--color-text-secondary)' }}>₩</span>}
                  suffix={<span style={{ color: 'var(--color-text-secondary)' }}>원</span>}
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Big variant</p>
                <TextField
                  variant="big"
                  label="계좌번호"
                  value={bigInputValue}
                  onChange={(e) => setBigInputValue(e.target.value)}
                  placeholder="숫자만 입력"
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Hero variant</p>
                <TextField
                  variant="hero"
                  label="금액 입력"
                  value={heroInputValue}
                  onChange={(e) => setHeroInputValue(e.target.value)}
                  placeholder="0"
                  suffix={<span>원</span>}
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Error 상태</p>
                <TextField
                  label="비밀번호"
                  value=""
                  onChange={() => { }}
                  placeholder="6자리"
                  hasError
                  errorMessage="비밀번호가 일치하지 않습니다."
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Disabled 상태</p>
                <TextField
                  label="아이디"
                  value="toss_user"
                  onChange={() => { }}
                  disabled
                  helpMessage="아이디는 변경할 수 없습니다."
                />
              </div>
              <div>
                <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>TextArea</p>
                <TextArea
                  label="메모"
                  value={textAreaValue}
                  onChange={setTextAreaValue}
                  placeholder="내용을 입력하세요..."
                  maxLength={200}
                  helpMessage="최대 200자까지 입력 가능합니다."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
