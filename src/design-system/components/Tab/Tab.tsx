import React, { createContext, useContext, useState, useId, useRef, useEffect } from 'react';
import './Tab.css';

// --- Context ---
interface TabContextValue {
    activeValue: string;
    onChange: (value: string) => void;
    baseId: string;
    size: 'small' | 'large';
}
const TabContext = createContext<TabContextValue | null>(null);

const useTabContext = () => {
    const ctx = useContext(TabContext);
    if (!ctx) throw new Error('Tab subcomponents must be inside <Tab>');
    return ctx;
};

// --- Root ---
export interface TabProps {
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    size?: 'small' | 'large';
    children: React.ReactNode;
}

const TabRoot: React.FC<TabProps> = ({
    defaultValue = '',
    value,
    onChange,
    size = 'large',
    children,
}) => {
    const [internal, setInternal] = useState(defaultValue);
    const activeValue = value ?? internal;
    const baseId = useId();

    const handleChange = (v: string) => {
        setInternal(v);
        onChange?.(v);
    };

    return (
        <TabContext.Provider value={{ activeValue, onChange: handleChange, baseId, size }}>
            <div className={`tds-tab tds-tab--size-${size}`}>{children}</div>
        </TabContext.Provider>
    );
};

// --- List ---
export interface TabListProps {
    children: React.ReactNode;
    fluid?: boolean;
    itemGap?: number;
    ariaLabel?: string;
}

const TabList: React.FC<TabListProps> = ({ children, fluid = false, itemGap, ariaLabel }) => {
    const { activeValue } = useTabContext();
    const listRef = useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({ opacity: 0 });

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        const activeBtn = list.querySelector<HTMLButtonElement>('[aria-selected="true"]');
        if (activeBtn) {
            setIndicatorStyle({
                left: activeBtn.offsetLeft,
                width: activeBtn.offsetWidth,
                opacity: 1,
            });
        }
    }, [activeValue]);

    return (
        <div
            ref={listRef}
            className={`tds-tab-list ${fluid ? 'tds-tab-list--fluid' : ''}`}
            role="tablist"
            aria-label={ariaLabel}
            style={itemGap !== undefined ? { gap: itemGap } : undefined}
        >
            {children}
            <span className="tds-tab-list__indicator" style={indicatorStyle} aria-hidden="true" />
        </div>
    );
};

// --- Item ---
export interface TabItemProps {
    value: string;
    children: React.ReactNode;
    disabled?: boolean;
    redBean?: boolean;
}

const TabItem: React.FC<TabItemProps> = ({ value, children, disabled, redBean = false }) => {
    const { activeValue, onChange, baseId } = useTabContext();
    const isActive = activeValue === value;
    const tabId = `${baseId}-tab-${value}`;
    const panelId = `${baseId}-panel-${value}`;

    return (
        <button
            id={tabId}
            className={[
                'tds-tab-item',
                isActive ? 'tds-tab-item--active' : '',
                disabled ? 'tds-tab-item--disabled' : '',
            ].filter(Boolean).join(' ')}
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            disabled={disabled}
            onClick={() => !disabled && onChange(value)}
        >
            <span className="tds-tab-item__label">{children}</span>
            {redBean && <span className="tds-tab-item__red-bean" aria-hidden="true" />}
        </button>
    );
};

// --- Panel ---
export interface TabPanelProps {
    value: string;
    children: React.ReactNode;
}

const TabPanel: React.FC<TabPanelProps> = ({ value, children }) => {
    const { activeValue, baseId } = useTabContext();
    const tabId = `${baseId}-tab-${value}`;
    const panelId = `${baseId}-panel-${value}`;

    if (activeValue !== value) return null;

    return (
        <div id={panelId} className="tds-tab-panel" role="tabpanel" aria-labelledby={tabId}>
            {children}
        </div>
    );
};

export const Tab = Object.assign(TabRoot, {
    List: TabList,
    Item: TabItem,
    Panel: TabPanel,
});
