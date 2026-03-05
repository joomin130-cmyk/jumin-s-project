import React from 'react';
import './List.css';

export interface ListProps extends React.HTMLAttributes<HTMLUListElement | HTMLOListElement | HTMLDivElement> {
    as?: 'ul' | 'ol' | 'div';
    children: React.ReactNode;
    paddingH?: number | string;
    hoverInsetH?: number | string;
}

export const List: React.FC<ListProps> = ({ as: Component = 'ul', children, className = '', paddingH, hoverInsetH, style, ...props }) => {
    const cssVars: Record<string, string> = {};
    if (paddingH !== undefined) {
        cssVars['--tds-list-padding-h'] = typeof paddingH === 'number' ? `${paddingH}px` : paddingH;
    }
    if (hoverInsetH !== undefined) {
        cssVars['--tds-list-row-hover-inset-h'] = typeof hoverInsetH === 'number' ? `${hoverInsetH}px` : hoverInsetH;
    }

    return (
        <Component
            className={`tds-list ${className}`}
            style={{ ...cssVars, ...style } as React.CSSProperties}
            {...props}
        >
            {children}
        </Component>
    );
};
