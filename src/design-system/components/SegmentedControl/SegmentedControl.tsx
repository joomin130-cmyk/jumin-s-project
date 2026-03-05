import React, { useRef, useState, useEffect } from 'react';
import './SegmentedControl.css';

export interface SegmentedControlOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface SegmentedControlProps {
    options: SegmentedControlOption[];
    value: string;
    onChange: (value: string) => void;
    size?: 'small' | 'medium';
    /** 라디오그룹의 목적을 설명하는 레이블. 스크린리더가 컨트롤 그룹 이름을 읽는 데 사용됩니다. */
    'aria-label'?: string;
    className?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
    options,
    value,
    onChange,
    size = 'medium',
    'aria-label': ariaLabel,
    className = '',
}) => {
    const activeIndex = options.findIndex(o => o.value === value);
    const containerRef = useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const buttons = container.querySelectorAll<HTMLButtonElement>('.tds-segmented-control__item');
        const activeBtn = buttons[activeIndex];
        if (activeBtn) {
            setIndicatorStyle({
                width: `${activeBtn.offsetWidth}px`,
                left: `${activeBtn.offsetLeft}px`,
            });
        }
    }, [activeIndex, options]);

    return (
        <div
            ref={containerRef}
            className={`tds-segmented-control tds-segmented-control--size-${size} ${className}`}
            role="radiogroup"
            aria-label={ariaLabel}
        >
            {activeIndex >= 0 && (
                <span className="tds-segmented-control__indicator" style={indicatorStyle} aria-hidden="true" />
            )}
            {options.map(option => (
                <button
                    key={option.value}
                    className={`tds-segmented-control__item ${value === option.value ? 'tds-segmented-control__item--active' : ''}`}
                    onClick={() => !option.disabled && onChange(option.value)}
                    disabled={option.disabled}
                    role="radio"
                    aria-checked={value === option.value}
                    type="button"
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};
