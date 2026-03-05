import React from 'react';
import './ListHeaderFooter.css';

// --- List Header ---
export interface ListHeaderProps extends React.HTMLAttributes<HTMLDivElement | HTMLLIElement> {
    as?: 'div' | 'li';
    title: string;
    description?: string;
    rightAction?: React.ReactNode;
    className?: string;
}

export const ListHeader: React.FC<ListHeaderProps> = ({
    as: Component = 'div',
    title,
    description,
    rightAction,
    className = '',
    ...props
}) => (
    <Component className={`tds-list-header ${className}`} {...props}>
        <div className="tds-list-header__text">
            <span className="tds-list-header__title">{title}</span>
            {description && <span className="tds-list-header__description">{description}</span>}
        </div>
        {rightAction && <div className="tds-list-header__right">{rightAction}</div>}
    </Component>
);

// --- List Footer ---
export interface ListFooterProps extends React.HTMLAttributes<HTMLDivElement | HTMLLIElement> {
    as?: 'div' | 'li';
    children: React.ReactNode;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

export const ListFooter: React.FC<ListFooterProps> = ({
    as: Component = 'div',
    children,
    align = 'left',
    className = '',
    ...props
}) => (
    <Component className={`tds-list-footer tds-list-footer--align-${align} ${className}`} {...props}>
        {children}
    </Component>
);
