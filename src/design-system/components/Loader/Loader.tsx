import React from 'react';
import './Loader.css';

export interface LoaderProps {
    /** 로더 크기. small=20px, medium=32px, large=48px @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    /** SVG stroke 색상 (CSS 색상값). 미지정 시 `--color-primary` 토큰이 적용됩니다. */
    color?: string;
    className?: string;
}

export const Loader: React.FC<LoaderProps> = ({
    size = 'medium',
    color,
    className = '',
}) => {
    return (
        <div
            className={`tds-loader tds-loader--size-${size} ${className}`}
            role="status"
            aria-label="로딩 중"
            style={color ? { '--tds-loader-color': color } as React.CSSProperties : undefined}
        >
            <svg viewBox="0 0 50 50" className="tds-loader__svg" aria-hidden="true">
                <circle
                    className="tds-loader__circle"
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    strokeWidth="4"
                />
            </svg>
        </div>
    );
};
