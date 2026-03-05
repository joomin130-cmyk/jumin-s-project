import React, { createContext, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

// --- Context ---
interface ModalContextValue {
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    isExiting: boolean;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

function useModalContext() {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('Modal compound components must be rendered within the Modal component');
    }
    return context;
}

// --- Props ---
export interface ModalProps {
    /** 모달 열림 상태. `false`→`true`로 변경 시 진입 애니메이션, 반대는 종료 애니메이션이 실행됩니다. */
    open: boolean;
    /** 모달 상태 변경 요청 콜백. 오버레이 클릭 또는 외부 닫기 요청 시 실행됩니다. */
    onOpenChange?: (open: boolean) => void;
    /** 종료 애니메이션이 완전히 끝난 후 호출됩니다. DOM 정리 타이밍에 활용하세요. */
    onExited?: () => void;
    children: React.ReactNode;
}

export interface ModalOverlayProps {
    /** 오버레이(배경 딤) 클릭 시 커스텀 핸들러. 미지정 시 `onOpenChange(false)`가 호출됩니다. */
    onClick?: () => void;
    className?: string;
}

export interface ModalContentProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    /** 모달 제목 요소의 id — 스크린리더가 모달 이름을 읽는 데 사용됩니다. */
    'aria-labelledby'?: string;
}

// --- Components ---

const ModalRoot: React.FC<ModalProps> = ({ open, onOpenChange, onExited, children }) => {
    const [shouldRender, setShouldRender] = useState(open);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        if (open) {
            setShouldRender(true);
            setIsExiting(false);
            document.body.style.overflow = 'hidden';
        } else if (shouldRender) {
            // Start exit animation
            setIsExiting(true);
            document.body.style.overflow = '';

            // Wait for animation to complete before unmounting
            const timer = setTimeout(() => {
                setShouldRender(false);
                setIsExiting(false);
                onExited?.();
            }, 300); // match CSS duration 0.3s

            return () => clearTimeout(timer);
        }
    }, [open, shouldRender, onExited]);

    useEffect(() => {
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    if (!shouldRender) return null;

    return createPortal(
        <ModalContext.Provider value={{ open, onOpenChange, isExiting }}>
            <div className={`tds-modal-portal ${isExiting ? 'is-exiting' : ''}`}>
                {children}
            </div>
        </ModalContext.Provider>,
        document.body
    );
};

const ModalOverlay: React.FC<ModalOverlayProps> = ({ onClick, className = '' }) => {
    const { onOpenChange } = useModalContext();

    const handleClick = () => {
        onClick?.();
        if (!onClick && onOpenChange) {
            onOpenChange(false);
        }
    };

    return (
        <div
            className={`tds-modal-overlay ${className}`}
            onClick={handleClick}
            aria-hidden="true"
        />
    );
};

const ModalContent = React.forwardRef<HTMLDivElement, ModalContentProps>(
    ({ children, className = '', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={`tds-modal-content ${className}`}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                {...props}
            >
                {children}
            </div>
        );
    }
);

// --- Compound Export ---
export const Modal = Object.assign(ModalRoot, {
    Overlay: ModalOverlay,
    Content: ModalContent,
});
