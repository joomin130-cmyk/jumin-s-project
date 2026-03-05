// src/design-system/components/Button/Button.tsx
import React from 'react';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement | HTMLAnchorElement> {
    children?: React.ReactNode;
    /** 렌더링할 HTML 요소. `'a'`로 지정하면 링크 버튼이 됩니다. @default 'button' */
    as?: 'button' | 'a';
    /** 버튼 색상 의도. `'primary'`(파랑), `'danger'`(빨강), `'light'`(흰색), `'dark'`(어두운) @default 'primary' */
    color?: 'primary' | 'danger' | 'light' | 'dark';
    /** 버튼 채우기 방식. `'fill'`(단색), `'weak'`(연한 배경) @default 'fill' */
    variant?: 'fill' | 'weak';
    /** 버튼 너비 표시 방식. `'inline'`(콘텐츠 너비), `'full'`(부모 전체 너비) @default 'inline' */
    display?: 'inline' | 'full';
    /** 버튼 크기. 높이: small=32px, medium=40px, large=48px, xlarge=56px @default 'medium' */
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    /** `true`이면 로딩 스피너를 표시하고 클릭을 비활성화합니다. `aria-busy`가 자동으로 설정됩니다. */
    loading?: boolean;
    /** 버튼 비활성화 여부. `as='a'`일 때는 `aria-disabled`가 적용됩니다. */
    disabled?: boolean;
    /** `as='a'`일 때 이동할 URL */
    href?: string;
    className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
    (
        {
            children,
            as = 'button',
            color = 'primary',
            variant = 'fill',
            display = 'inline',
            size = 'medium',
            loading = false,
            disabled = false,
            className = '',
            ...props
        },
        ref
    ) => {
        const Component = as as any; // Type override for dynamic tag

        const ariaDisabled = disabled || loading;

        const classNames = [
            'tds-button',
            `tds-button--size-${size}`,
            `tds-button--color-${color}`,
            `tds-button--variant-${variant}`,
            `tds-button--display-${display}`,
            loading ? 'tds-button--loading' : '',
            className
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <Component
                ref={ref}
                className={classNames}
                disabled={as === 'button' ? ariaDisabled : undefined}
                aria-disabled={as === 'a' ? ariaDisabled : undefined}
                aria-busy={loading}
                {...props}
            >
                <span className="tds-button__content" style={{ opacity: loading ? 0 : 1 }}>
                    {children}
                </span>
                {loading && (
                    <div className="tds-button__loader" aria-hidden="true">
                        <span className="tds-button__loader-dot" />
                        <span className="tds-button__loader-dot" />
                        <span className="tds-button__loader-dot" />
                    </div>
                )}
            </Component>
        );
    }
);

Button.displayName = 'Button';
