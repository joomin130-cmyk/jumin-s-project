import React, { useState } from 'react';
import './Rating.css';

export interface RatingProps {
    /** 현재 별점 값 (1 ~ max) */
    value: number;
    /** 별점 변경 시 호출. `readOnly=true`이면 호출되지 않습니다. */
    onChange?: (value: number) => void;
    /** 별의 최대 개수 @default 5 */
    max?: number;
    /** 별 아이콘 크기. small=18px, medium=24px, large=32px @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    /** `true`이면 클릭/hover 상호작용이 비활성화되고 `role="img"`가 적용됩니다. */
    readOnly?: boolean;
    className?: string;
}

export const Rating: React.FC<RatingProps> = ({
    value,
    onChange,
    max = 5,
    size = 'medium',
    readOnly = false,
    className = '',
}) => {
    const [hover, setHover] = useState(-1);

    const displayValue = hover >= 0 ? hover + 1 : value;

    return (
        <div
            className={`tds-rating tds-rating--size-${size} ${readOnly ? 'tds-rating--readonly' : ''} ${className}`}
            role={readOnly ? 'img' : 'radiogroup'}
            aria-label={`${value}/${max}점`}
        >
            {Array.from({ length: max }).map((_, i) => {
                const starValue = i + 1;
                const isActive = starValue <= displayValue;

                return (
                    <button
                        key={i}
                        className={`tds-rating__star ${isActive ? 'tds-rating__star--active' : ''}`}
                        onClick={() => !readOnly && onChange?.(starValue)}
                        onMouseEnter={() => !readOnly && setHover(i)}
                        onMouseLeave={() => !readOnly && setHover(-1)}
                        disabled={readOnly}
                        type="button"
                        aria-label={`${starValue}점`}
                    >
                        ★
                    </button>
                );
            })}
        </div>
    );
};
