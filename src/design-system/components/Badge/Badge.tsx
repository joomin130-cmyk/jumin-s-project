// src/design-system/components/Badge/Badge.tsx
import React from 'react';
import './Badge.css';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'fill' | 'weak';
    size?: 'xxsmall' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
    color?: 'blue' | 'teal' | 'green' | 'red' | 'yellow' | 'elephant';
    children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    (
        { variant = 'fill', size = 'medium', color = 'blue', className = '', children, ...props },
        ref
    ) => {
        const classNames = [
            'tds-badge',
            `tds-badge--size-${size}`,
            `tds-badge--color-${color}`,
            `tds-badge--variant-${variant}`,
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <span ref={ref} className={classNames} {...props}>
                {children}
            </span>
        );
    }
);

Badge.displayName = 'Badge';
