import React, { useId } from 'react';
import './Slider.css';

export interface SliderProps {
    /** 현재 슬라이더 값 (제어 컴포넌트) */
    value: number;
    /** 값 변경 시 호출. 새 숫자 값을 인자로 전달합니다. */
    onChange: (value: number) => void;
    /** 슬라이더 최솟값. `aria-valuemin`에도 반영됩니다. @default 0 */
    min?: number;
    /** 슬라이더 최댓값. `aria-valuemax`에도 반영됩니다. @default 100 */
    max?: number;
    /** 값 변경 단위 @default 1 */
    step?: number;
    /** `true`이면 interaction이 비활성화되고 opacity가 낮아집니다. */
    disabled?: boolean;
    /** `true`이면 슬라이더 아래에 현재 값 레이블을 표시합니다. */
    showLabel?: boolean;
    /** 값 레이블 포맷 함수. 예: `(v) => v + '%'` */
    formatLabel?: (value: number) => string;
    /** 슬라이더 위에 표시할 텍스트 레이블. `htmlFor`로 input과 연결됩니다. */
    label?: string;
    className?: string;
}

export const Slider: React.FC<SliderProps> = ({
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    showLabel = false,
    formatLabel,
    label,
    className = '',
}) => {
    const id = useId();
    const percent = ((value - min) / (max - min)) * 100;
    const displayLabel = formatLabel ? formatLabel(value) : String(value);

    return (
        <div className={`tds-slider ${disabled ? 'tds-slider--disabled' : ''} ${className}`}>
            {label && (
                <label htmlFor={id} className="tds-slider__label typography-st8">
                    {label}
                </label>
            )}
            <div className="tds-slider__track-wrapper">
                <div className="tds-slider__track">
                    <div
                        className="tds-slider__fill"
                        style={{ width: `${percent}%` }}
                    />
                </div>
                <input
                    id={id}
                    type="range"
                    className="tds-slider__input"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    disabled={disabled}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={value}
                    style={{ '--slider-percent': `${percent}%` } as React.CSSProperties}
                />
            </div>
            {showLabel && (
                <div className="tds-slider__value-label typography-st8">
                    {displayLabel}
                </div>
            )}
        </div>
    );
};
