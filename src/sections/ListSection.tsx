import { ChevronRight, CreditCard, MapPin, Phone } from 'lucide-react';
import { ListRow } from '../design-system/components/ListRow/ListRow';
import { List } from '../design-system/components/List/List';
import { ListHeader, ListFooter } from '../design-system/components/ListRow/ListHeaderFooter';
import { useToast } from '../design-system/components/Toast/Toast';

export function ListSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">List</span>
      </div>
      <h1 className="page-title">List</h1>
      <p className="page-desc">관련 있는 항목들을 세로로 나열하여 보여줄 때 사용합니다.</p>

      <div className="preview-hero" style={{ padding: 0 }}>
        <List style={{ margin: 0 }}>
          <ListRow
            as="li"
            left={
              <ListRow.AssetIcon shape="squircle" color="var(--blue500)">
                <CreditCard size={18} color="#fff" />
              </ListRow.AssetIcon>
            }
            contents={
              <ListRow.Texts label="토스카드" description="후불교통 · 체크카드" caption="2024.01.01 발급" />
            }
            right={
              <ListRow.IconButton onClick={() => toast.show('카드 상세')}>
                <ChevronRight size={18} />
              </ListRow.IconButton>
            }
          />
        </List>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">다양한 리스트 행 (ListRow)</h3>
          <div className="preview-frame" style={{ padding: 0 }}>
            <div style={{ padding: 24 }}>
              <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', margin: '0 0 12px' }}>기본 텍스트</p>
              <List style={{ margin: 0, padding: 0, borderRadius: 12 }}>
                <ListHeader as="li" title="최근 거래" description="오늘" />
                <li aria-hidden="true"></li>
                <ListRow
                  as="li"
                  contents={<ListRow.Texts label="카카오페이" description="결제" />}
                  right={<ListRow.Texts label="-12,000원" align="right" />}
                />
                <li aria-hidden="true"></li>
                <ListRow
                  as="li"
                  contents={<ListRow.Texts label="스타벅스" description="커피" />}
                  right={<ListRow.Texts label="-6,500원" align="right" />}
                />
                <li aria-hidden="true"></li>
                <ListFooter as="li">총 2건의 거래내역</ListFooter>
              </List>

              <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', margin: '32px 0 12px' }}>AssetIcon + 멀티 텍스트</p>
              <List style={{ margin: 0, padding: 0, borderRadius: 12 }}>
                <ListRow
                  as="li"
                  left={
                    <ListRow.AssetIcon shape="squircle" color="var(--blue500)">
                      <CreditCard size={18} color="#fff" />
                    </ListRow.AssetIcon>
                  }
                  contents={
                    <ListRow.Texts label="토스카드" description="후불교통 · 체크카드" caption="2024.01.01 발급" />
                  }
                  right={
                    <ListRow.IconButton onClick={() => toast.show('카드 상세')}>
                      <ChevronRight size={18} />
                    </ListRow.IconButton>
                  }
                />
                <li aria-hidden="true"></li>
                <ListRow
                  as="li"
                  left={
                    <ListRow.AssetIcon shape="circle" color="var(--orange500)">
                      <MapPin size={18} color="#fff" />
                    </ListRow.AssetIcon>
                  }
                  contents={<ListRow.Texts label="서울특별시 마포구" description="자주 가는 장소" />}
                />
                <li aria-hidden="true"></li>
                <ListRow
                  as="li"
                  nonInteractive
                  left={
                    <ListRow.AssetIcon shape="squircle" color="var(--grey200)">
                      <Phone size={18} color="var(--grey600)" />
                    </ListRow.AssetIcon>
                  }
                  contents={<ListRow.Texts label="010-1234-5678" description="연락처" />}
                />
              </List>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
