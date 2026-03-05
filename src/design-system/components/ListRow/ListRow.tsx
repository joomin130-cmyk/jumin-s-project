import React from 'react';
import { ChevronRight } from 'lucide-react';
import './ListRow.css';

// ─── AssetIcon ─────────────────────────────────────────────────────────────

interface AssetIconProps {
    children: React.ReactNode;
    shape?: 'original' | 'squircle' | 'card' | 'circle';
    variant?: 'fill' | 'clear';
    size?: number;
    color?: string;
}

const AssetIcon: React.FC<AssetIconProps> = ({
    children,
    shape = 'original',
    variant = 'clear',
    size = 40,
    color,
}) => (
    <div
        className={`tds-list-row__asset-icon tds-list-row__asset-icon--shape-${shape} tds-list-row__asset-icon--variant-${variant}`}
        style={{ width: size, height: size, backgroundColor: color }}
        aria-hidden="true"
    >
        {children}
    </div>
);

// ─── AssetImage ────────────────────────────────────────────────────────────

interface AssetImageProps {
    src: string;
    alt?: string;
    shape?: 'original' | 'squircle' | 'card' | 'circle' | 'square';
    size?: number;
}

const AssetImage: React.FC<AssetImageProps> = ({
    src,
    alt = '',
    shape = 'squircle',
    size = 40,
}) => (
    <img
        className={`tds-list-row__asset-image tds-list-row__asset-image--shape-${shape}`}
        src={src}
        alt={alt}
        style={{ width: size, height: size }}
    />
);

// ─── AssetText ─────────────────────────────────────────────────────────────

interface AssetTextProps {
    children: React.ReactNode;
    size?: number;
    color?: string;
    backgroundColor?: string;
}

const AssetText: React.FC<AssetTextProps> = ({
    children,
    size = 40,
    color,
    backgroundColor,
}) => (
    <div
        className="tds-list-row__asset-text typography-st8"
        style={{ width: size, height: size, color, backgroundColor }}
    >
        {children}
    </div>
);

// ─── Texts ─────────────────────────────────────────────────────────────────

type TextsLayout =
    | '1RowTypeA' | '1RowTypeB'
    | '2RowTypeA' | '2RowTypeB' | '2RowTypeC' | '2RowTypeD'
    | '3RowTypeA' | '3RowTypeB' | '3RowTypeC';

interface TextsProps {
    label?: React.ReactNode;
    description?: React.ReactNode;
    caption?: React.ReactNode;
    layout?: TextsLayout;
    align?: 'left' | 'right';
}

const Texts: React.FC<TextsProps> = ({
    label,
    description,
    caption,
    layout = '1RowTypeA',
    align = 'left',
}) => (
    <div className={`tds-list-row__texts tds-list-row__texts--${layout} tds-list-row__texts--align-${align}`}>
        {label && <span className="tds-list-row__texts-label">{label}</span>}
        {description && <span className="tds-list-row__texts-description">{description}</span>}
        {caption && <span className="tds-list-row__texts-caption">{caption}</span>}
    </div>
);

// ─── IconButton (right area용) ─────────────────────────────────────────────

interface RowIconButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'fill' | 'clear' | 'border';
    ariaLabel?: string;
}

const RowIconButton: React.FC<RowIconButtonProps> = ({
    children,
    onClick,
    variant = 'clear',
    ariaLabel,
}) => (
    <button
        className={`tds-list-row__icon-button tds-list-row__icon-button--${variant}`}
        onClick={onClick}
        type="button"
        aria-label={ariaLabel}
    >
        {children}
    </button>
);

// ─── Root ──────────────────────────────────────────────────────────────────

export interface ListRowProps extends React.HTMLAttributes<HTMLDivElement | HTMLLIElement> {
    as?: 'div' | 'li';
    contents?: React.ReactNode;
    subTitle?: React.ReactNode;
    left?: React.ReactNode;
    right?: React.ReactNode;
    verticalPadding?: 'small' | 'medium' | 'large' | 'xlarge';
    withArrow?: boolean;
    nonInteractive?: boolean;
}

const ListRowRoot = React.forwardRef<HTMLDivElement | HTMLLIElement, ListRowProps>(
    (
        {
            as: Component = 'div',
            contents,
            subTitle,
            left,
            right,
            verticalPadding = 'medium',
            withArrow = false,
            nonInteractive = false,
            className = '',
            children,
            ...props
        },
        ref
    ) => {
        const baseClass = [
            'tds-list-row',
            `tds-list-row--padding-${verticalPadding}`,
            nonInteractive ? 'tds-list-row--non-interactive' : '',
            className,
        ].filter(Boolean).join(' ');

        // Interactive rows (non-list items without nonInteractive flag) should be keyboard accessible
        const interactiveProps = !nonInteractive && Component === 'div' ? {
            tabIndex: props.tabIndex ?? 0,
            onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    (e.currentTarget as HTMLElement).click();
                }
                (props as React.HTMLAttributes<HTMLElement>).onKeyDown?.(e as any);
            },
        } : {};

        // Unified rendering: automatically process left, contents, and right wrapped in their respective containers
        return (
            <Component ref={ref as any} className={baseClass} {...interactiveProps} {...props}>
                {left && <div className="tds-list-row__left">{left}</div>}
                {(contents || subTitle) && (
                    <div className="tds-list-row__content">
                        {typeof contents === 'string' || typeof contents === 'number' ? (
                            <div className="tds-list-row__contents typography-t6">{contents}</div>
                        ) : (
                            contents
                        )}
                        {subTitle && (
                            <div className="tds-list-row__subtitle typography-st3">{subTitle}</div>
                        )}
                    </div>
                )}
                {(right || withArrow) && (
                    <div className="tds-list-row__right">
                        {right}
                        {withArrow && <ChevronRight className="tds-list-row__arrow" size={20} aria-hidden="true" />}
                    </div>
                )}
            </Component>
        );
    }
);

ListRowRoot.displayName = 'ListRow';

export const ListRow = Object.assign(ListRowRoot, {
    AssetIcon,
    AssetImage,
    AssetText,
    Texts,
    IconButton: RowIconButton,
});
