import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Tab } from '../design-system/components/Tab/Tab';

export function TabSection() {
  const [tabValue, setTabValue] = useState('tab1');
  const [tabSmallValue, setTabSmallValue] = useState('a');

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Tab</span>
      </div>
      <h1 className="page-title">Tab</h1>
      <p className="page-desc">동일한 계층의 화면을 빠르게 전환할 때 사용합니다.</p>

      <div className="preview-hero">
        <Tab value={tabValue} onChange={setTabValue} size="large">
          <Tab.List>
            <Tab.Item value="tab1">홈</Tab.Item>
            <Tab.Item value="tab2">소비</Tab.Item>
            <Tab.Item value="tab3">혜택</Tab.Item>
          </Tab.List>
        </Tab>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">크기 (Size)</h3>
          <div className="preview-frame">
            <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', marginBottom: 8 }}>Large (기본)</p>
            <Tab value={tabValue} onChange={setTabValue} size="large">
              <Tab.List>
                <Tab.Item value="tab1">홈</Tab.Item>
                <Tab.Item value="tab2">소비</Tab.Item>
                <Tab.Item value="tab3">혜택</Tab.Item>
                <Tab.Item value="tab4" redBean>알림</Tab.Item>
                <Tab.Item value="tab5" disabled>비활성</Tab.Item>
              </Tab.List>
              <Tab.Panel value="tab1"><p style={{ color: 'var(--color-text-secondary)' }}>홈 탭 콘텐츠</p></Tab.Panel>
              <Tab.Panel value="tab2"><p style={{ color: 'var(--color-text-secondary)' }}>소비 탭 콘텐츠</p></Tab.Panel>
              <Tab.Panel value="tab3"><p style={{ color: 'var(--color-text-secondary)' }}>혜택 탭 콘텐츠</p></Tab.Panel>
              <Tab.Panel value="tab4"><p style={{ color: 'var(--color-text-secondary)' }}>알림 탭 콘텐츠</p></Tab.Panel>
            </Tab>
            <p className="typography-st8" style={{ color: 'var(--color-text-secondary)', margin: '24px 0 8px' }}>Small</p>
            <Tab value={tabSmallValue} onChange={setTabSmallValue} size="small">
              <Tab.List>
                <Tab.Item value="a">전체</Tab.Item>
                <Tab.Item value="b">최근</Tab.Item>
                <Tab.Item value="c">즐겨찾기</Tab.Item>
              </Tab.List>
              <Tab.Panel value="a"><p style={{ color: 'var(--color-text-secondary)' }}>전체 목록</p></Tab.Panel>
              <Tab.Panel value="b"><p style={{ color: 'var(--color-text-secondary)' }}>최근 항목</p></Tab.Panel>
              <Tab.Panel value="c"><p style={{ color: 'var(--color-text-secondary)' }}>즐겨찾기 목록</p></Tab.Panel>
            </Tab>
          </div>
        </div>
      </section>
    </div>
  );
}
