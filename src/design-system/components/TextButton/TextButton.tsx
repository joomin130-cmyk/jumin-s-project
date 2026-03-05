import React from 'react';
import './TextButton.css';

export interface TextButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    color?: 'primary' | 'dark' | 'secondary';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    underline?: boolean;
    className?: string;
}

export const TextButton: React.FC<TextButtonProps> = ({
    children,
    onClick,
    color = 'primary',
    size = 'medium',
    disabled = false,
    underline = false,
    className = '',
}) => (
    <button
        className={[
            'tds-text-button',
            `tds-text-button--color-${color}`,
            `tds-text-button--size-${size}`,
            underline ? 'tds-text-button--underline' : '',
            className,
        ].filter(Boolean).join(' ')}
        onClick={onClick}
        disabled={disabled}
        type="button"
    >
        {children}
    </button>
);
