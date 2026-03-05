import React, { createContext } from 'react';
import { createPortal } from 'react-dom';
import './BottomSheet.css';

// --- Context ---
interface BottomSheetContextValue {
    onClose?: () => void;
}
const BottomSheetContext = createContext<BottomSheetContextValue>({});

// --- Components ---
interface BottomSheetProps {
    open: boolean;
    onClose?: () => void;
    children: React.ReactNode;
}

const BottomSheetRoot: React.FC<BottomSheetProps> = ({ open, onClose, children }) => {
    if (!open) return null;

    return createPortal(
        <BottomSheetContext.Provider value={{ onClose }}>
            <div className="tds-bottom-sheet-portal" aria-modal="true" role="dialog">
                <div
                    className="tds-bottom-sheet-overlay"
                    onClick={onClose}
                    aria-hidden="true"
                />
                <div className="tds-bottom-sheet-container">
                    {children}
                </div>
            </div>
        </BottomSheetContext.Provider>,
        document.body
    );
};

const BottomSheetHandle: React.FC = () => (
    <div className="tds-bottom-sheet-handle" aria-hidden="true">
        <div className="tds-bottom-sheet-handle__bar" />
    </div>
);

interface BottomSheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const BottomSheetContent: React.FC<BottomSheetContentProps> = ({ children, className = '', ...props }) => (
    <div className={`tds-bottom-sheet-content ${className}`} {...props}>
        {children}
    </div>
);

export const BottomSheet = Object.assign(BottomSheetRoot, {
    Handle: BottomSheetHandle,
    Content: BottomSheetContent,
});
