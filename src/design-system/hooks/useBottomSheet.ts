import { useState, useCallback } from 'react';

export interface BottomSheetOptions {
    /** 배경 클릭 시 닫기 */
    closeOnBackdrop?: boolean;
}

/**
 * useBottomSheet — BottomSheet를 명령형(imperative)으로 제어하는 훅
 *
 * @example
 * const { isOpen, open, close } = useBottomSheet();
 *
 * <button onClick={open}>열기</button>
 * <BottomSheet isOpen={isOpen} onClose={close}>...</BottomSheet>
 */
export const useBottomSheet = (options?: BottomSheetOptions) => {
    const [isOpen, setIsOpen] = useState(false);

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);
    const toggle = useCallback(() => setIsOpen((v) => !v), []);

    return {
        isOpen,
        open,
        close,
        toggle,
        bottomSheetProps: {
            isOpen,
            onClose: close,
            closeOnBackdrop: options?.closeOnBackdrop ?? true,
        },
    };
};
