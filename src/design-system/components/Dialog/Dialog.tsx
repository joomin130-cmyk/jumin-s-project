import React, { createContext, useContext } from 'react';
import { Modal } from '../Modal/Modal';
import { Button } from '../Button/Button';
import './Dialog.css';

// ─── ConfirmDialog Context ────────────────────────────────────────────────────
interface ConfirmDialogContextValue {
    onClose?: () => void;
    actionsLayout: 'split' | 'end';
}

const ConfirmDialogContext = createContext<ConfirmDialogContextValue | null>(null);

// ─── Sub-components ───────────────────────────────────────────────────────────

// Title
export interface ConfirmDialogTitleProps {
    /** 렌더링할 HTML 요소. @default 'h2' */
    as?: React.ElementType;
    children: React.ReactNode;
}

const ConfirmDialogTitle: React.FC<ConfirmDialogTitleProps> = ({
    as: Tag = 'h2',
    children,
}) => <Tag className="tds-dialog__title">{children}</Tag>;

// Description
export interface ConfirmDialogDescriptionProps {
    /** 렌더링할 HTML 요소. @default 'p' */
    as?: React.ElementType;
    children: React.ReactNode;
}

const ConfirmDialogDescription: React.FC<ConfirmDialogDescriptionProps> = ({
    as: Tag = 'p',
    children,
}) => <Tag className="tds-dialog__description">{children}</Tag>;

// CancelButton
export interface ConfirmDialogCancelButtonProps {
    color?: 'primary' | 'danger' | 'light' | 'dark';
    variant?: 'fill' | 'weak';
    size?: 'medium' | 'large' | 'xlarge';
    /**
     * 클릭 시 실행할 추가 동작. 별도로 `onClose`를 호출할 필요 없음 —
     * CancelButton은 클릭 시 **항상** 다이얼로그를 자동으로 닫습니다.
     */
    onClick?: () => void;
    children: React.ReactNode;
}

const ConfirmDialogCancelButton: React.FC<ConfirmDialogCancelButtonProps> = ({
    color = 'dark',
    variant = 'weak',
    size = 'large',
    onClick,
    children,
}) => {
    const ctx = useContext(ConfirmDialogContext);
    const isEnd = ctx?.actionsLayout === 'end';

    const handleClick = () => {
        onClick?.();
        ctx?.onClose?.(); // 항상 자동 close
    };

    return (
        <Button
            size={size}
            color={color}
            variant={variant}
            display={isEnd ? 'inline' : 'full'}
            onClick={handleClick}
        >
            {children}
        </Button>
    );
};

// ConfirmButton
export interface ConfirmDialogConfirmButtonProps {
    color?: 'primary' | 'danger' | 'dark' | 'light';
    variant?: 'fill' | 'weak';
    size?: 'medium' | 'large' | 'xlarge';
    /**
     * 클릭 시 실행할 동작 (API 호출, 상태 업데이트 등). 별도로 `onClose`를 호출할 필요 없음 —
     * ConfirmButton은 클릭 시 **항상** 다이얼로그를 자동으로 닫습니다.
     */
    onClick?: () => void;
    children: React.ReactNode;
}

const ConfirmDialogConfirmButton: React.FC<ConfirmDialogConfirmButtonProps> = ({
    color = 'primary',
    variant = 'fill',
    size = 'large',
    onClick,
    children,
}) => {
    const ctx = useContext(ConfirmDialogContext);
    const isEnd = ctx?.actionsLayout === 'end';

    const handleClick = () => {
        onClick?.();
        ctx?.onClose?.(); // 항상 자동 close
    };

    return (
        <Button
            size={size}
            color={color}
            variant={variant}
            display={isEnd ? 'inline' : 'full'}
            onClick={handleClick}
        >
            {children}
        </Button>
    );
};

// ─── AlertDialog ──────────────────────────────────────────────────────────────
export interface AlertDialogProps {
    open: boolean;
    /** 다이얼로그 닫기 요청 콜백 (오버레이 클릭 등). `ConfirmDialog.onClose`와 동일한 시그니처. */
    onClose: () => void;
    title?: string;
    description: string;
    confirmLabel?: string;
    /**
     * 확인 버튼 클릭 시 실행할 동작. 별도로 `onClose`를 호출할 필요 없음 —
     * 확인 버튼은 항상 다이얼로그를 자동으로 닫습니다.
     */
    onConfirm?: () => void;
}

export const AlertDialog: React.FC<AlertDialogProps> = ({
    open,
    onClose,
    title,
    description,
    confirmLabel = '확인',
    onConfirm,
}) => {
    const handleConfirm = () => {
        onConfirm?.();
        onClose();
    };

    return (
        <Modal open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
            <Modal.Overlay />
            <Modal.Content className="tds-dialog">
                {title && <h2 className="tds-dialog__title">{title}</h2>}
                <p className="tds-dialog__description">{description}</p>
                <Button size="large" display="full" color="primary" onClick={handleConfirm}>
                    {confirmLabel}
                </Button>
            </Modal.Content>
        </Modal>
    );
};

// ─── ConfirmDialog ────────────────────────────────────────────────────────────
export interface ConfirmDialogProps {
    open: boolean;
    /** 제목 영역. `<ConfirmDialog.Title>`을 사용하거나 문자열을 직접 전달할 수 있습니다. */
    title?: React.ReactNode;
    /** 설명 영역. `<ConfirmDialog.Description>`을 사용하거나 문자열을 직접 전달할 수 있습니다. */
    description?: React.ReactNode;
    /** 취소 버튼. `<ConfirmDialog.CancelButton>`을 사용합니다. */
    cancelButton?: React.ReactNode;
    /** 확인 버튼. `<ConfirmDialog.ConfirmButton>`을 사용합니다. */
    confirmButton?: React.ReactNode;
    /**
     * 액션 버튼 레이아웃
     * - `'split'` (기본): 두 버튼이 전체 너비를 균등 분할
     * - `'end'`: 오른쪽 정렬, 버튼은 콘텐츠 너비만큼만 차지
     */
    actionsLayout?: 'split' | 'end';
    /** 다이얼로그 닫기 요청 콜백. `AlertDialog.onClose`와 동일한 시그니처. */
    onClose?: () => void;
}

type ConfirmDialogComponent = React.FC<ConfirmDialogProps> & {
    Title: typeof ConfirmDialogTitle;
    Description: typeof ConfirmDialogDescription;
    CancelButton: typeof ConfirmDialogCancelButton;
    ConfirmButton: typeof ConfirmDialogConfirmButton;
};

export const ConfirmDialog: ConfirmDialogComponent = ({
    open,
    title,
    description,
    cancelButton,
    confirmButton,
    onClose,
    actionsLayout = 'split',
}) => {
    const handleOpenChange = (isOpen: boolean) => {
        if (!isOpen) onClose?.();
    };

    return (
        <ConfirmDialogContext.Provider value={{ onClose, actionsLayout }}>
            <Modal open={open} onOpenChange={handleOpenChange}>
                <Modal.Overlay />
                <Modal.Content className={`tds-dialog tds-dialog--actions-${actionsLayout}`}>
                    {title}
                    {description}
                    {(cancelButton || confirmButton) && (
                        <div className={`tds-dialog__actions tds-dialog__actions--${actionsLayout}`}>
                            {cancelButton}
                            {confirmButton}
                        </div>
                    )}
                </Modal.Content>
            </Modal>
        </ConfirmDialogContext.Provider>
    );
};

ConfirmDialog.Title = ConfirmDialogTitle;
ConfirmDialog.Description = ConfirmDialogDescription;
ConfirmDialog.CancelButton = ConfirmDialogCancelButton;
ConfirmDialog.ConfirmButton = ConfirmDialogConfirmButton;
