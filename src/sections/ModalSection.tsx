import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '../design-system/components/Button/Button';
import { Modal } from '../design-system/components/Modal/Modal';

export function ModalSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Modal</span>
      </div>
      <h1 className="page-title">Modal</h1>
      <p className="page-desc">현재 화면 위에 새로운 콘텐츠를 띄워야 할 때 사용합니다.</p>

      <div className="preview-hero">
        <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
        <Modal open={isModalOpen} onOpenChange={setIsModalOpen}>
          <Modal.Overlay />
          <Modal.Content>
            <p className="typography-t5" style={{ marginTop: 0, marginBottom: 24, color: 'var(--color-text)' }}>
              동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세
            </p>
            <Button size="large" display="full" color="primary" onClick={() => setIsModalOpen(false)}>
              확인
            </Button>
          </Modal.Content>
        </Modal>
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>
        <div className="usage-subsection">
          <h3 className="usage-subsection__title">기본 모달 띄우기</h3>
          <div className="preview-frame">
            <p style={{ color: 'var(--color-text)', fontSize: '15px', lineHeight: 1.6, marginBottom: 16 }}>
              버튼을 클릭하여 모달을 띄워보세요. 딤(Dim) 영역을 클릭하면 모달이 닫힙니다.
            </p>
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
