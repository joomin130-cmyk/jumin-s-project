import React, { useState, useRef, useId } from 'react';
import './Tooltip.css';

export interface TooltipProps {
    content: string;
    position?: 'top' | 'bottom' | 'left' | 'right';
    children: React.ReactElement;
    delay?: number;
}

export const Tooltip: React.FC<TooltipProps> = ({
    content,
    position = 'top',
    children,
    delay = 300,
}) => {
    const [visible, setVisible] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const tooltipId = useId();

    const show = () => {
        timerRef.current = setTimeout(() => setVisible(true), delay);
    };

    const hide = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setVisible(false);
    };

    return (
        <span
            className="tds-tooltip-wrapper"
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={hide}
            aria-describedby={visible ? tooltipId : undefined}
        >
            {children}
            {visible && (
                <span
                    id={tooltipId}
                    className={`tds-tooltip tds-tooltip--${position}`}
                    role="tooltip"
                >
                    {content}
                    <span className="tds-tooltip__arrow" aria-hidden="true" />
                </span>
            )}
        </span>
    );
};
