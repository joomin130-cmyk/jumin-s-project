import { useState, useCallback } from 'react';

export interface DialogOptions {
    title?: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;
}

export interface DialogState extends DialogOptions {
    isOpen: boolean;
    resolve?: (confirmed: boolean) => void;
}

/**
 * useDialog — Dialog를 명령형(imperative)으로 제어하는 훅
 *
 * @example
 * const { dialogState, confirm } = useDialog();
 *
 * const handleDelete = async () => {
 *   const ok = await confirm({ title: '삭제할까요?', destructive: true });
 *   if (ok) deleteItem();
 * };
 */
export const useDialog = () => {
    const [dialogState, setDialogState] = useState<DialogState>({
        isOpen: false,
    });

    const confirm = useCallback((options: DialogOptions): Promise<boolean> => {
        return new Promise((resolve) => {
            setDialogState({
                ...options,
                isOpen: true,
                resolve,
            });
        });
    }, []);

    const alert = useCallback((options: Omit<DialogOptions, 'cancelLabel'>): Promise<void> => {
        return new Promise((resolve) => {
            setDialogState({
                ...options,
                isOpen: true,
                resolve: () => resolve(),
            });
        });
    }, []);

    const closeDialog = useCallback((confirmed: boolean) => {
        dialogState.resolve?.(confirmed);
        setDialogState((prev) => ({ ...prev, isOpen: false, resolve: undefined }));
    }, [dialogState]);

    return { dialogState, confirm, alert, closeDialog };
};
