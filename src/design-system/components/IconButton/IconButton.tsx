import React from 'react';
import './IconButton.css';

export interface IconButtonProps {
    /** 버튼 내부에 렌더링할 아이콘 ReactNode (예: Lucide 아이콘) */
    icon: React.ReactNode;
    /** 버튼 크기. small=32px, medium=40px, large=48px @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    /** 버튼 스타일. fill(채운 배경), outline(테두리), ghost(투명) @default 'ghost' */
    variant?: 'fill' | 'outline' | 'ghost';
    /** 버튼 색상 의도 @default 'dark' */
    color?: 'primary' | 'dark' | 'danger';
    /** 비활성화 여부 */
    disabled?: boolean;
    /** 클릭 이벤트 핸들러 */
    onClick?: () => void;
    /** 스크린리더를 위한 레이블. 아이콘만 표시되므로 반드시 지정해야 합니다. */
    label: string;
    className?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
    icon,
    size = 'medium',
    variant = 'ghost',
    color = 'dark',
    disabled = false,
    onClick,
    label,
    className = '',
}) => {
    return (
        <button
            className={[
                'tds-icon-button',
                `tds-icon-button--size-${size}`,
                `tds-icon-button--variant-${variant}`,
                `tds-icon-button--color-${color}`,
                className,
            ].filter(Boolean).join(' ')}
            disabled={disabled}
            onClick={onClick}
            aria-label={label}
            type="button"
        >
            {icon}
        </button>
    );
};
