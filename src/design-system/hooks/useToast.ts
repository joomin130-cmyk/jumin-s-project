import { useState, useCallback, useRef } from 'react';

export interface ToastOptions {
    message: string;
    duration?: number;
    type?: 'default' | 'success' | 'error';
}

export interface ToastItem extends ToastOptions {
    id: string;
}

/**
 * useToast — Toast를 명령형(imperative)으로 제어하는 훅
 *
 * @example
 * const { toasts, showToast, hideToast } = useToast();
 *
 * showToast({ message: '저장되었어요', type: 'success' });
 */
export const useToast = () => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const timerRefs = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    const hideToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
        clearTimeout(timerRefs.current[id]);
        delete timerRefs.current[id];
    }, []);

    const showToast = useCallback(({ message, duration = 2500, type = 'default' }: ToastOptions) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const item: ToastItem = { id, message, duration, type };

        setToasts((prev) => [...prev, item]);

        timerRefs.current[id] = setTimeout(() => {
            hideToast(id);
        }, duration);

        return id;
    }, [hideToast]);

    return { toasts, showToast, hideToast };
};
