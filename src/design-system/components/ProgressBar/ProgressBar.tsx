import React from 'react';
import './ProgressBar.css';

export interface ProgressBarProps {
    /** 진행률 (0–100). 범위를 초과하면 자동으로 클램핑됩니다. */
    value: number;
    /** 채우기 색상 의도 @default 'primary' */
    color?: 'primary' | 'danger' | 'success' | 'warning';
    /** 트랙 높이. small=4px, medium=8px, large=12px @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    className?: string;
    /** `true`이면 오른쪽에 퍼센트 레이블을 표시합니다. */
    showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    color = 'primary',
    size = 'medium',
    className = '',
    showLabel = false,
}) => {
    const clamped = Math.min(100, Math.max(0, value));

    return (
        <div className={`tds-progress-bar tds-progress-bar--size-${size} ${className}`}>
            <div
                className={`tds-progress-bar__track`}
                role="progressbar"
                aria-valuenow={clamped}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className={`tds-progress-bar__fill tds-progress-bar--color-${color}`}
                    style={{ width: `${clamped}%` }}
                />
            </div>
            {showLabel && (
                <span className="tds-progress-bar__label">{clamped}%</span>
            )}
        </div>
    );
};
