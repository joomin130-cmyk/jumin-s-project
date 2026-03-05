import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { ListRow } from '../design-system/components/ListRow/ListRow';
import { List } from '../design-system/components/List/List';
import { BottomSheet } from '../design-system/components/BottomSheet/BottomSheet';

export function BottomSheetSection() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Bottom Sheet</span>
      </div>
      <h1 className="page-title">Bottom Sheet</h1>
      <p className="page-desc">화면 하단에서 올라와 추가적인 액션이나 정보를 제공합니다.</p>

      <div className="preview-hero">
        <Button onClick={() => setIsSheetOpen(true)}>Open Bottom Sheet</Button>
        <BottomSheet open={isSheetOpen} onClose={() => setIsSheetOpen(false)}>
          <BottomSheet.Handle />
          <BottomSheet.Content>
            <h3 style={{ marginTop: 0, marginBottom: 16, color: 'var(--color-text)' }}>계좌 선택</h3>
            <List paddingH={0} hoverInsetH={-10}>
              <ListRow
                as="li"
                contents={<ListRow.Texts label="토스뱅크 통장" description="1,234,567원" />}
              />
              <li aria-hidden="true"></li>
              <ListRow
                as="li"
                contents={<ListRow.Texts label="카카오뱅크" description="567,890원" />}
              />
              <li aria-hidden="true"></li>
              <ListRow
                as="li"
                contents={<ListRow.Texts label="국민은행" description="98,765원" />}
              />
            </List>
            <div style={{ marginTop: 20 }}>
              <Button display="full" onClick={() => setIsSheetOpen(false)}>확인</Button>
            </div>
          </BottomSheet.Content>
        </BottomSheet>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">기본 동작</h3>
          <div className="preview-frame">
            <p style={{ color: 'var(--color-text)', fontSize: '15px', lineHeight: 1.6, marginBottom: 16 }}>
              버튼을 클릭하여 시트를 엽니다. 핸들을 내리거나 딤(Dim) 영역을 누르면 닫힙니다.
            </p>
            <Button onClick={() => setIsSheetOpen(true)}>Open Bottom Sheet</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
