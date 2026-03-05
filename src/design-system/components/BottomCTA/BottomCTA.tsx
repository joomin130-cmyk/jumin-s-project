import './BottomCTA.css';
import { Button } from '../Button/Button';

interface BottomCTABaseProps {
    fixed?: boolean;
    className?: string;
}

export interface SingleBottomCTAProps extends BottomCTABaseProps {
    label: string;
    onClick: () => void;
    disabled?: boolean;
    loading?: boolean;
    color?: 'primary' | 'dark' | 'danger';
}

export interface DoubleBottomCTAProps extends BottomCTABaseProps {
    primaryLabel: string;
    secondaryLabel: string;
    onPrimary: () => void;
    onSecondary: () => void;
    primaryDisabled?: boolean;
    primaryLoading?: boolean;
    primaryColor?: 'primary' | 'dark' | 'danger';
}

export const BottomCTA = {
    Single: ({ label, onClick, disabled, loading, color = 'primary', fixed = true, className = '' }: SingleBottomCTAProps) => (
        <div className={`tds-bottom-cta ${fixed ? 'tds-bottom-cta--fixed' : ''} ${className}`}>
            <Button display="full" color={color} onClick={onClick} disabled={disabled} loading={loading}>
                {label}
            </Button>
        </div>
    ),

    Double: ({ primaryLabel, secondaryLabel, onPrimary, onSecondary, primaryDisabled, primaryLoading, primaryColor = 'primary', fixed = true, className = '' }: DoubleBottomCTAProps) => (
        <div className={`tds-bottom-cta tds-bottom-cta--double ${fixed ? 'tds-bottom-cta--fixed' : ''} ${className}`}>
            <Button display="full" variant="weak" color="dark" onClick={onSecondary}>
                {secondaryLabel}
            </Button>
            <Button display="full" color={primaryColor} onClick={onPrimary} disabled={primaryDisabled} loading={primaryLoading}>
                {primaryLabel}
            </Button>
        </div>
    ),
};
