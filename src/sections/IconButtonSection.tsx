import { ChevronRight, Bell, Settings, Heart, Share2, Star } from 'lucide-react';
import { IconButton } from '../design-system/components/IconButton/IconButton';
import { useToast } from '../design-system/components/Toast/Toast';

export function IconButtonSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Icon Button</span>
      </div>
      <h1 className="page-title">Icon Button</h1>
      <p className="page-desc">아이콘만으로 액션을 명확하게 전달할 수 있을 때 사용합니다.</p>

      <div className="preview-hero">
        <IconButton icon={<Bell size={24} />} label="알림" variant="ghost" />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">스타일 및 크기</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <IconButton icon={<Bell size={20} />} label="알림" variant="ghost" />
              <IconButton icon={<Settings size={20} />} label="설정" variant="fill" />
              <IconButton icon={<Heart size={20} />} label="좋아요" variant="outline" color="danger" />
              <IconButton icon={<Share2 size={20} />} label="공유" size="small" />
              <IconButton icon={<Star size={20} />} label="즐겨찾기" size="large" color="primary" variant="fill" />
              <IconButton icon={<Bell size={20} />} label="비활성화" disabled />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
