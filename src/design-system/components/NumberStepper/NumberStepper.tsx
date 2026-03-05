import React from 'react';
import { Minus, Plus } from 'lucide-react';
import './NumberStepper.css';

export interface NumberStepperProps {
    /** 현재 값 (제어 컴포넌트) */
    value: number;
    /** 값 변경 시 호출. 새 숫자 값을 인자로 전달합니다. */
    onChange: (value: number) => void;
    /** 최솟값. 이 값에서 − 버튼이 비활성화됩니다. @default 0 */
    min?: number;
    /** 최댓값. 이 값에서 + 버튼이 비활성화됩니다. @default 100 */
    max?: number;
    /** 증감 단위 @default 1 */
    step?: number;
    /** 레이아웃 variant @default 'field' */
    variant?: 'field' | 'standalone';
    /** 컴포넌트 크기 @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    /** `true`이면 interaction이 비활성화됩니다. */
    disabled?: boolean;
    className?: string;
}

const ICON_SIZE: Record<NonNullable<NumberStepperProps['size']>, number> = {
    small: 16,
    medium: 18,
    large: 20,
};

export const NumberStepper: React.FC<NumberStepperProps> = ({
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    variant = 'field',
    size = 'medium',
    disabled = false,
    className = '',
}) => {
    const clamp = (v: number) => Math.min(max, Math.max(min, v));

    const handleDecrease = () => onChange(clamp(value - step));
    const handleIncrease = () => onChange(clamp(value + step));

    const isAtMin = value <= min;
    const isAtMax = value >= max;
    const iconSize = ICON_SIZE[size];

    const containerClass = [
        'tds-number-stepper',
        `tds-number-stepper--${variant}`,
        `tds-number-stepper--size-${size}`,
        disabled ? 'tds-number-stepper--disabled' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={containerClass} role="group">
            <button
                type="button"
                className="tds-number-stepper__button tds-number-stepper__button--decrease"
                onClick={handleDecrease}
                disabled={disabled || isAtMin}
                aria-label="감소"
            >
                <Minus size={iconSize} strokeWidth={2.5} />
            </button>

            <span
                className="tds-number-stepper__value"
                aria-live="polite"
                aria-atomic="true"
            >
                {value}
            </span>

            <button
                type="button"
                className="tds-number-stepper__button tds-number-stepper__button--increase"
                onClick={handleIncrease}
                disabled={disabled || isAtMax}
                aria-label="증가"
            >
                <Plus size={iconSize} strokeWidth={2.5} />
            </button>
        </div>
    );
};
