import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './BottomInfo.css';

export interface BottomInfoProps {
    isOpen: boolean;
    onClose?: () => void;
    title?: React.ReactNode;
    description?: React.ReactNode;
    children?: React.ReactNode;
    /** 닫기 버튼 표시 여부 */
    closable?: boolean;
    /** 배경 클릭 시 닫기 */
    closeOnBackdrop?: boolean;
    className?: string;
}

export const BottomInfo: React.FC<BottomInfoProps> = ({
    isOpen,
    onClose,
    title,
    description,
    children,
    closable = true,
    closeOnBackdrop = true,
    className = '',
}) => {
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose?.();
        };
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="tds-bottom-info__overlay" onClick={closeOnBackdrop ? onClose : undefined} role="presentation">
            <div
                ref={contentRef}
                className={`tds-bottom-info ${className}`}
                role="dialog"
                aria-modal="true"
                aria-label={typeof title === 'string' ? title : undefined}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="tds-bottom-info__handle" aria-hidden="true" />

                {(title || closable) && (
                    <div className="tds-bottom-info__header">
                        {title && (
                            <p className="tds-bottom-info__title typography-t5">{title}</p>
                        )}
                        {closable && onClose && (
                            <button
                                className="tds-bottom-info__close"
                                onClick={onClose}
                                type="button"
                                aria-label="닫기"
                            >
                                <X size={20} />
                            </button>
                        )}
                    </div>
                )}

                {description && (
                    <p className="tds-bottom-info__description typography-st3">{description}</p>
                )}

                {children && (
                    <div className="tds-bottom-info__body">{children}</div>
                )}
            </div>
        </div>
    );
};
