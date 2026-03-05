import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SearchField } from '../design-system/components/SearchField/SearchField';
import { useToast } from '../design-system/components/Toast/Toast';

export function SearchFieldSection() {
  const toast = useToast();
  const [searchValue, setSearchValue] = useState('');

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Search Field</span>
      </div>
      <h1 className="page-title">Search Field</h1>
      <p className="page-desc">원하는 정보를 검색할 때 사용하는 입력 필드입니다.</p>

      <div className="preview-hero">
        <SearchField
          value={searchValue}
          onChange={setSearchValue}
          onSearch={v => toast.show(`"${v}" 검색`, { type: 'default' })}
          placeholder="계좌, 카드 검색"
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">기본 사용</h3>
          <div className="preview-frame">
            <SearchField
              value={searchValue}
              onChange={setSearchValue}
              onSearch={v => toast.show(`"${v}" 검색`, { type: 'default' })}
              placeholder="계좌, 카드 검색"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
