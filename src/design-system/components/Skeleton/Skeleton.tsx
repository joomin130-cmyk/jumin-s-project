import React from 'react';
import './Skeleton.css';

export interface SkeletonProps {
    /** 스켈레톤 너비. 숫자면 px, 문자열이면 그대로 적용됩니다. @default '100%' */
    width?: string | number;
    /** 스켈레톤 높이. 숫자면 px, 문자열이면 그대로 적용됩니다. @default '16px' */
    height?: string | number;
    /**
     * 테두리 반경.
     * - `false` → 6px
     * - `true` → 9999px (pill)
     * - 문자열 → CSS border-radius 값 그대로 적용
     * @default false
     */
    rounded?: boolean | string;
    /** 애니메이션 종류. shimmer(광택), pulse(깜빡임), none(없음) @default 'shimmer' */
    animation?: 'shimmer' | 'pulse' | 'none';
    className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    width = '100%',
    height = '16px',
    rounded = false,
    animation = 'shimmer',
    className = '',
}) => {
    const borderRadius =
        rounded === true
            ? '9999px'
            : rounded === false
                ? '6px'
                : rounded;

    return (
        <div
            className={`tds-skeleton tds-skeleton--anim-${animation} ${className}`}
            style={{
                width: typeof width === 'number' ? `${width}px` : width,
                height: typeof height === 'number' ? `${height}px` : height,
                borderRadius,
            }}
            aria-hidden="true"
        />
    );
};
