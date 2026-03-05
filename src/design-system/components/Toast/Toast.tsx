import React, { useEffect, useState, createContext, useContext, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './Toast.css';

// ─── Filled icon helpers ──────────────────────────────────────────────────────
const IconSuccess = () => (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="10" fill="var(--color-success)" />
        <path d="M5.5 10l3 3.5 6-7" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconError = () => (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="10" fill="var(--color-danger)" />
        <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
);

const IconWarning = () => (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="10" fill="var(--color-warning)" />
        <path d="M10 6v5.5" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="10" cy="14.5" r="1" fill="white" />
    </svg>
);

const toastIcon: Record<string, React.ReactNode> = {
    success: <IconSuccess />,
    error:   <IconError />,
    warning: <IconWarning />,
};

// --- Types ---
export type ToastPosition =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'top-center'
    | 'top-left'
    | 'top-right';

export interface ToastItem {
    /** 각 토스트의 고유 식별자 (내부 관리용) */
    id: string;
    /** 표시할 텍스트 메시지 */
    message: string;
    /** 토스트가 자동으로 사라지기까지의 시간(ms) @default 2500 */
    duration?: number;
    /** 토스트 유형. 아이콘에 영향을 줍니다. @default 'default' */
    type?: 'default' | 'success' | 'error' | 'warning';
}

interface ToastContextValue {
    show: (message: string, options?: Partial<Omit<ToastItem, 'id' | 'message'>>) => void;
}

// --- Context ---
const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within ToastProvider');
    return ctx;
};

// --- Provider ---
interface ToastProviderProps {
    children: React.ReactNode;
    /** 토스트가 표시될 위치 @default 'bottom-center' */
    position?: ToastPosition;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
    children,
    position = 'bottom-center',
}) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const show = useCallback((message: string, options?: Partial<Omit<ToastItem, 'id' | 'message'>>) => {
        const id = `toast-${Date.now()}-${Math.random()}`;
        const item: ToastItem = { id, message, duration: 2500, type: 'default', ...options };
        setToasts(prev => [...prev, item]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, item.duration);
    }, []);

    return (
        <ToastContext.Provider value={{ show }}>
            {children}
            {createPortal(
                <div
                    className={`tds-toast-container tds-toast-container--position-${position}`}
                    aria-live="polite"
                    aria-atomic="false"
                >
                    {toasts.map(toast => (
                        <div
                            key={toast.id}
                            className={`tds-toast tds-toast--type-${toast.type}`}
                            role="status"
                        >
                            {toast.type && toastIcon[toast.type] && (
                                <span className="tds-toast__icon">{toastIcon[toast.type]}</span>
                            )}
                            <span className="tds-toast__message">{toast.message}</span>
                        </div>
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
};

// --- Standalone Toast component (for direct rendering) ---
export const Toast: React.FC<{ item: ToastItem; onDismiss?: () => void }> = ({ item, onDismiss }) => {
    useEffect(() => {
        if (!onDismiss) return;
        const t = setTimeout(() => onDismiss(), item.duration ?? 2500);
        return () => clearTimeout(t);
    }, [item, onDismiss]);

    const type = item.type ?? 'default';
    return (
        <div className={`tds-toast tds-toast--type-${type}`} role="status">
            {toastIcon[type] && (
                <span className="tds-toast__icon">{toastIcon[type]}</span>
            )}
            <span className="tds-toast__message">{item.message}</span>
        </div>
    );
};
