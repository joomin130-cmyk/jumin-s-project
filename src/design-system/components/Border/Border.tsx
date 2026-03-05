import React from 'react';
import './Border.css';

export interface BorderProps extends React.HTMLAttributes<HTMLDivElement> {
    /**
     * 보더의 형태를 결정합니다.
     * @default 'full'
     */
    type?: 'full' | 'padding24' | 'height16';
}

export const Border = React.forwardRef<HTMLDivElement, BorderProps>(
    ({ type = 'full', className = '', ...props }, ref) => {
        const classNames = [
            'tds-border',
            `tds-border--${type}`,
            className
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div
                ref={ref}
                className={classNames}
                {...props}
            />
        );
    }
);
