import React, { useRef, useId } from 'react';
import './SplitTextField.css';

export interface SplitTextFieldProps {
    length: number;
    value?: string;
    onChange?: (value: string) => void;
    hasError?: boolean;
    errorMessage?: string;
    disabled?: boolean;
    type?: 'text' | 'number' | 'password';
    label?: string;
    className?: string;
}

export const SplitTextField: React.FC<SplitTextFieldProps> = ({
    length,
    value = '',
    onChange,
    hasError = false,
    errorMessage,
    disabled = false,
    type = 'text',
    label,
    className = '',
}) => {
    const id = useId();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const cells = Array.from({ length });

    const getCell = (index: number) => value[index] ?? '';

    const handleChange = (index: number, char: string) => {
        const sanitized = char.slice(-1); // 한 글자만
        const arr = value.split('');
        arr[index] = sanitized;
        const next = arr.join('').slice(0, length);
        onChange?.(next);

        if (sanitized && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !getCell(index) && index > 0) {
            inputRefs.current[index - 1]?.focus();
            const arr = value.split('');
            arr[index - 1] = '';
            onChange?.(arr.join(''));
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\s/g, '').slice(0, length);
        onChange?.(pasted);
        const nextFocus = Math.min(pasted.length, length - 1);
        inputRefs.current[nextFocus]?.focus();
    };

    return (
        <div className={`tds-split-text-field ${hasError ? 'tds-split-text-field--error' : ''} ${disabled ? 'tds-split-text-field--disabled' : ''} ${className}`}>
            {label && (
                <label className="tds-split-text-field__label typography-st8" id={id}>
                    {label}
                </label>
            )}
            <div className="tds-split-text-field__cells" aria-labelledby={label ? id : undefined} role="group">
                {cells.map((_, index) => (
                    <input
                        key={index}
                        ref={(el) => { inputRefs.current[index] = el; }}
                        className="tds-split-text-field__cell typography-t4"
                        type={type === 'password' ? 'password' : 'text'}
                        inputMode={type === 'number' ? 'numeric' : 'text'}
                        maxLength={1}
                        value={getCell(index)}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        disabled={disabled}
                        aria-label={`${index + 1}번째 입력`}
                    />
                ))}
            </div>
            {hasError && errorMessage && (
                <div className="tds-split-text-field__error-message typography-st11" role="alert">
                    {errorMessage}
                </div>
            )}
        </div>
    );
};
