import { ChevronRight, User, Edit3, CreditCard, Trash2, MoreHorizontal } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { IconButton } from '../design-system/components/IconButton/IconButton';
import { Menu } from '../design-system/components/Menu/Menu';
import { useToast } from '../design-system/components/Toast/Toast';

export function MenuSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Menu</span>
      </div>
      <h1 className="page-title">Menu</h1>
      <p className="page-desc">버튼을 눌렀을 때 나타나는 추가적인 액션 목록입니다.</p>

      <div className="preview-hero">
        <Menu trigger={<Button size="medium">메뉴 열기</Button>} placement="bottom-start">
          <Menu.Item icon={<User size={16} />} onClick={() => toast.show('프로필 보기')}>
            프로필 보기
          </Menu.Item>
          <Menu.Item icon={<Edit3 size={16} />} onClick={() => toast.show('편집')}>
            편집
          </Menu.Item>
        </Menu>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">메뉴 아이템 및 트리거</h3>
          <div className="preview-frame">
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', minHeight: 200 }}>
              <Menu trigger={<Button size="small">메뉴 열기</Button>} placement="bottom-start">
                <Menu.Item icon={<User size={16} />} onClick={() => toast.show('프로필 보기')}>
                  프로필 보기
                </Menu.Item>
                <Menu.Item icon={<Edit3 size={16} />} onClick={() => toast.show('편집')}>
                  편집
                </Menu.Item>
                <Menu.Item icon={<CreditCard size={16} />} selected onClick={() => toast.show('결제 수단')}>
                  결제 수단
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item icon={<Trash2 size={16} />} destructive onClick={() => toast.show('삭제', { type: 'error' })}>
                  삭제
                </Menu.Item>
              </Menu>

              <Menu trigger={<IconButton icon={<MoreHorizontal size={20} />} label="더보기" variant="ghost" />} placement="bottom-end">
                <Menu.Item onClick={() => toast.show('공유')}>공유하기</Menu.Item>
                <Menu.Item onClick={() => toast.show('신고')} destructive>신고하기</Menu.Item>
                <Menu.Item disabled>숨기기 (준비중)</Menu.Item>
              </Menu>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
