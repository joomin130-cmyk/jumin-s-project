// ─── Foundation ───────────────────────────────────────────────────────────
export type {} from './foundation/colors.css';

// ─── Components ───────────────────────────────────────────────────────────

// Basic
export { Badge }                from './components/Badge/Badge';
export type { BadgeProps }      from './components/Badge/Badge';

export { Border }               from './components/Border/Border';
export type { BorderProps }     from './components/Border/Border';

export { Button }               from './components/Button/Button';
export type { ButtonProps }     from './components/Button/Button';

export { Checkbox }             from './components/Checkbox/Checkbox';
export type { CheckboxProps }   from './components/Checkbox/Checkbox';

export { IconButton }           from './components/IconButton/IconButton';
export type { IconButtonProps } from './components/IconButton/IconButton';

export { TextButton }           from './components/TextButton/TextButton';
export type { TextButtonProps } from './components/TextButton/TextButton';

export { Switch }               from './components/Switch/Switch';
export type { SwitchProps }     from './components/Switch/Switch';

// Input
export { TextField }            from './components/TextField/TextField';
export type { TextFieldProps }  from './components/TextField/TextField';

export { TextArea }             from './components/TextField/TextArea';
export type { TextAreaProps }   from './components/TextField/TextArea';

export { SplitTextField }       from './components/TextField/SplitTextField';
export type { SplitTextFieldProps } from './components/TextField/SplitTextField';

export { SearchField }          from './components/SearchField/SearchField';
export type { SearchFieldProps } from './components/SearchField/SearchField';

export { Slider }               from './components/Slider/Slider';
export type { SliderProps }     from './components/Slider/Slider';

export { NumberStepper }            from './components/NumberStepper/NumberStepper';
export type { NumberStepperProps }  from './components/NumberStepper/NumberStepper';

// Navigation & Selection
export { Tab }                  from './components/Tab/Tab';
export type { TabProps, TabListProps, TabItemProps, TabPanelProps } from './components/Tab/Tab';

export { SegmentedControl }     from './components/SegmentedControl/SegmentedControl';
export type { SegmentedControlProps, SegmentedControlOption } from './components/SegmentedControl/SegmentedControl';

export { Menu }                 from './components/Menu/Menu';
export type { MenuProps, MenuItemProps } from './components/Menu/Menu';

// Data Display
export { List }                 from './components/List/List';
export type { ListProps }       from './components/List/List';

export { ListRow }              from './components/ListRow/ListRow';
export type { ListRowProps }    from './components/ListRow/ListRow';

export { ListHeader, ListFooter } from './components/ListRow/ListHeaderFooter';
export type { ListHeaderProps, ListFooterProps } from './components/ListRow/ListHeaderFooter';

export { ProgressBar }          from './components/ProgressBar/ProgressBar';
export type { ProgressBarProps } from './components/ProgressBar/ProgressBar';

export { ProgressStepper }      from './components/ProgressStepper/ProgressStepper';
export type { ProgressStepperProps, ProgressStepperStep } from './components/ProgressStepper/ProgressStepper';

export { Rating }               from './components/Rating/Rating';
export type { RatingProps }     from './components/Rating/Rating';

export { Skeleton }             from './components/Skeleton/Skeleton';
export type { SkeletonProps }   from './components/Skeleton/Skeleton';

// Feedback & Overlay
export { Toast, ToastProvider } from './components/Toast/Toast';
export type { ToastPosition } from './components/Toast/Toast';

export { Tooltip }              from './components/Tooltip/Tooltip';
export type { TooltipProps }    from './components/Tooltip/Tooltip';

export { Modal }                from './components/Modal/Modal';
export type { ModalProps, ModalContentProps, ModalOverlayProps } from './components/Modal/Modal';

export { AlertDialog, ConfirmDialog } from './components/Dialog/Dialog';
export type {
    AlertDialogProps,
    ConfirmDialogProps,
    ConfirmDialogTitleProps,
    ConfirmDialogDescriptionProps,
    ConfirmDialogCancelButtonProps,
    ConfirmDialogConfirmButtonProps,
} from './components/Dialog/Dialog';

export { BottomSheet }          from './components/BottomSheet/BottomSheet';

export { BottomInfo }           from './components/BottomInfo/BottomInfo';
export type { BottomInfoProps } from './components/BottomInfo/BottomInfo';

export { BottomCTA }            from './components/BottomCTA/BottomCTA';
export type { SingleBottomCTAProps, DoubleBottomCTAProps } from './components/BottomCTA/BottomCTA';

export { Loader }               from './components/Loader/Loader';
export type { LoaderProps }     from './components/Loader/Loader';

// Navigation
export { Top }                  from './components/Top/Top';
export type { TopProps }        from './components/Top/Top';

// ─── Hooks ─────────────────────────────────────────────────────────────────
export { useDialog }            from './hooks/useDialog';
export type { DialogOptions, DialogState } from './hooks/useDialog';

export { useToast }             from './hooks/useToast';
export type { ToastOptions, ToastItem } from './hooks/useToast';

export { useBottomSheet }       from './hooks/useBottomSheet';
