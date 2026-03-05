import React from 'react';
import { ChevronLeft, X, ChevronDown } from 'lucide-react';
import './Top.css';

// ─── Sub-components ────────────────────────────────────────────────────────

const TitleParagraph: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h1 className="tds-top__title typography-t4" role="heading" aria-level={1}>{children}</h1>
);

const TitleTextButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button className="tds-top__title tds-top__title--button typography-t4" onClick={onClick} type="button">
        {children}
    </button>
);

const TitleSelector: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button className="tds-top__title tds-top__title--selector typography-t4" onClick={onClick} type="button" aria-haspopup="listbox">
        {children}
        <ChevronDown size={18} className="tds-top__title-chevron" aria-hidden="true" />
    </button>
);

const SubtitleParagraph: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="tds-top__subtitle typography-st3">{children}</p>
);

const SubtitleTextButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button className="tds-top__subtitle tds-top__subtitle--button typography-st3" onClick={onClick} type="button">
        {children}
    </button>
);

const SubtitleSelector: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button className="tds-top__subtitle tds-top__subtitle--selector typography-st3" onClick={onClick} type="button" aria-haspopup="listbox">
        {children}
        <ChevronDown size={14} className="tds-top__subtitle-chevron" aria-hidden="true" />
    </button>
);

const SubtitleBadges: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="tds-top__subtitle-badges">{children}</div>
);

const RightButton: React.FC<{ children: React.ReactNode; onClick?: () => void; ariaLabel?: string }> = ({ children, onClick, ariaLabel }) => (
    <button className="tds-top__action" onClick={onClick} type="button" aria-label={ariaLabel}>
        {children}
    </button>
);

const LowerButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button className="tds-top__lower-button typography-st5" onClick={onClick} type="button">
        {children}
    </button>
);

const LowerCTA: React.FC<{
    primary: React.ReactNode;
    secondary?: React.ReactNode;
    onPrimary?: () => void;
    onSecondary?: () => void;
}> = ({ primary, secondary, onPrimary, onSecondary }) => (
    <div className="tds-top__lower-cta">
        {secondary && (
            <button className="tds-top__lower-cta-btn tds-top__lower-cta-btn--secondary typography-st5" onClick={onSecondary} type="button">
                {secondary}
            </button>
        )}
        <button className="tds-top__lower-cta-btn tds-top__lower-cta-btn--primary typography-st5" onClick={onPrimary} type="button">
            {primary}
        </button>
    </div>
);

// ─── Root ──────────────────────────────────────────────────────────────────

export interface TopProps {
    onBack?: () => void;
    onClose?: () => void;
    right?: React.ReactNode;
    upper?: React.ReactNode;
    title?: React.ReactNode;
    subtitleTop?: React.ReactNode;
    subtitleBottom?: React.ReactNode;
    lower?: React.ReactNode;
    upperGap?: number;
    lowerGap?: number;
    transparent?: boolean;
    className?: string;
}

const TopRoot: React.FC<TopProps> = ({
    onBack,
    onClose,
    right,
    upper,
    title,
    subtitleTop,
    subtitleBottom,
    lower,
    upperGap,
    lowerGap,
    transparent = false,
    className = '',
}) => {
    const hasExtended = upper || subtitleTop || subtitleBottom || lower;

    return (
        <header className={['tds-top', transparent ? 'tds-top--transparent' : '', hasExtended ? 'tds-top--extended' : '', className].filter(Boolean).join(' ')}>
            <div className="tds-top__nav-row">
                <div className="tds-top__left">
                    {onBack && (
                        <button className="tds-top__action" onClick={onBack} aria-label="뒤로가기" type="button">
                            <ChevronLeft size={24} />
                        </button>
                    )}
                </div>
                {!hasExtended && title && <div className="tds-top__center">{title}</div>}
                <div className="tds-top__right">
                    {right ?? (onClose && (
                        <button className="tds-top__action" onClick={onClose} aria-label="닫기" type="button">
                            <X size={24} />
                        </button>
                    ))}
                </div>
            </div>
            {hasExtended && (
                <div className="tds-top__content" style={{ paddingTop: upperGap, paddingBottom: lowerGap }}>
                    {upper && <div className="tds-top__upper">{upper}</div>}
                    {subtitleTop && <div className="tds-top__subtitle-top">{subtitleTop}</div>}
                    {title && <div className="tds-top__title-area">{title}</div>}
                    {subtitleBottom && <div className="tds-top__subtitle-bottom">{subtitleBottom}</div>}
                    {lower && <div className="tds-top__lower">{lower}</div>}
                </div>
            )}
        </header>
    );
};

export const Top = Object.assign(TopRoot, {
    TitleParagraph,
    TitleTextButton,
    TitleSelector,
    SubtitleParagraph,
    SubtitleTextButton,
    SubtitleSelector,
    SubtitleBadges,
    RightButton,
    LowerButton,
    LowerCTA,
});
