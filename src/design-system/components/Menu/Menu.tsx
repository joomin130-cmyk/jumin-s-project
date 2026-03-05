import React, { createContext, useContext, useState, useRef, useEffect, useId } from 'react';
import { Check } from 'lucide-react';
import './Menu.css';

// ─── Context ───────────────────────────────────────────────────────────────
interface MenuContextValue {
    isOpen: boolean;
    close: () => void;
    triggerId: string;
    listId: string;
}

const MenuContext = createContext<MenuContextValue | null>(null);

const useMenuContext = () => {
    const ctx = useContext(MenuContext);
    if (!ctx) throw new Error('Menu subcomponents must be inside <Menu>');
    return ctx;
};

// ─── Trigger ───────────────────────────────────────────────────────────────
interface MenuTriggerProps {
    children: React.ReactNode;
}

const MenuTrigger: React.FC<MenuTriggerProps & { onToggle: () => void; triggerId: string; listId: string; isOpen: boolean }> = ({
    children,
    onToggle,
    triggerId,
    listId,
    isOpen,
}) => (
    <button
        id={triggerId}
        className="tds-menu__trigger"
        onClick={onToggle}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={listId}
    >
        {children}
    </button>
);

// ─── Item ──────────────────────────────────────────────────────────────────
export interface MenuItemProps {
    children: React.ReactNode;
    onClick?: () => void;
    selected?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    destructive?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
    children,
    onClick,
    selected = false,
    disabled = false,
    icon,
    destructive = false,
}) => {
    const { close } = useMenuContext();

    const handleClick = () => {
        if (disabled) return;
        onClick?.();
        close();
    };

    return (
        <li role="menuitem" aria-disabled={disabled}>
            <button
                className={[
                    'tds-menu__item',
                    selected ? 'tds-menu__item--selected' : '',
                    disabled ? 'tds-menu__item--disabled' : '',
                    destructive ? 'tds-menu__item--destructive' : '',
                ].filter(Boolean).join(' ')}
                onClick={handleClick}
                type="button"
                disabled={disabled}
            >
                {icon && <span className="tds-menu__item-icon" aria-hidden="true">{icon}</span>}
                <span className="tds-menu__item-label typography-t6">{children}</span>
                {selected && <Check size={16} className="tds-menu__item-check" aria-hidden="true" />}
            </button>
        </li>
    );
};

// ─── Divider ───────────────────────────────────────────────────────────────
const MenuDivider: React.FC = () => (
    <li role="separator" className="tds-menu__divider" aria-hidden="true" />
);

// ─── Root ──────────────────────────────────────────────────────────────────
export interface MenuProps {
    trigger: React.ReactNode;
    children: React.ReactNode;
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    className?: string;
}

const MenuRoot: React.FC<MenuProps> = ({
    trigger,
    children,
    placement = 'bottom-start',
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const baseId = useId();
    const triggerId = `${baseId}-trigger`;
    const listId = `${baseId}-list`;

    const close = () => setIsOpen(false);

    useEffect(() => {
        if (!isOpen) return;
        const handleClick = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                close();
            }
        };
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        document.addEventListener('mousedown', handleClick);
        document.addEventListener('keydown', handleEsc);
        return () => {
            document.removeEventListener('mousedown', handleClick);
            document.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen]);

    return (
        <MenuContext.Provider value={{ isOpen, close, triggerId, listId }}>
            <div
                ref={containerRef}
                className={`tds-menu ${className}`}
            >
                <MenuTrigger
                    onToggle={() => setIsOpen((v) => !v)}
                    triggerId={triggerId}
                    listId={listId}
                    isOpen={isOpen}
                >
                    {trigger}
                </MenuTrigger>

                {isOpen && (
                    <ul
                        id={listId}
                        className={`tds-menu__list tds-menu__list--${placement}`}
                        role="menu"
                        aria-labelledby={triggerId}
                    >
                        {children}
                    </ul>
                )}
            </div>
        </MenuContext.Provider>
    );
};

export const Menu = Object.assign(MenuRoot, {
    Item: MenuItem,
    Divider: MenuDivider,
});
