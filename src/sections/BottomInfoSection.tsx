import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { Border } from '../design-system/components/Border/Border';
import { ListRow } from '../design-system/components/ListRow/ListRow';
import { List } from '../design-system/components/List/List';
import { BottomInfo } from '../design-system/components/BottomInfo/BottomInfo';
import { useToast } from '../design-system/components/Toast/Toast';

export function BottomInfoSection() {
  const toast = useToast();
  const [isBottomInfoOpen, setIsBottomInfoOpen] = useState(false);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Bottom Info</span>
      </div>
      <h1 className="page-title">Bottom Info</h1>
      <p className="page-desc">화면 하단에서 부가적인 정보나 안내를 제공할 때 사용합니다.</p>

      <div className="preview-hero">
        <Button onClick={() => setIsBottomInfoOpen(true)}>Open Bottom Info</Button>
        <BottomInfo
          isOpen={isBottomInfoOpen}
          onClose={() => setIsBottomInfoOpen(false)}
          title="수수료 안내"
          description="이체 수수료는 이용 시간과 금융기관에 따라 달라질 수 있습니다."
          closable
        >
          <List paddingH={0}>
            <ListRow
              as="li"
              nonInteractive
              contents={<ListRow.Texts label="평일 09:00–17:00" description="수수료 없음" />}
            />
            <li aria-hidden="true"><Border /></li>
            <ListRow
              as="li"
              nonInteractive
              contents={<ListRow.Texts label="평일 17:00–09:00" description="500원" />}
            />
            <li aria-hidden="true"><Border /></li>
            <ListRow
              as="li"
              nonInteractive
              contents={<ListRow.Texts label="주말 / 공휴일" description="500원" />}
            />
          </List>
        </BottomInfo>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">정보 제공</h3>
          <div className="preview-frame">
            <p style={{ color: 'var(--color-text)', fontSize: '15px', lineHeight: 1.6, marginBottom: 16 }}>
              버튼을 클릭하여 하단 정보 시트를 확인하세요. <code>closable</code> 속성으로 닫기 버튼을 추가할 수 있습니다.
            </p>
            <Button onClick={() => setIsBottomInfoOpen(true)}>Open Bottom Info</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
