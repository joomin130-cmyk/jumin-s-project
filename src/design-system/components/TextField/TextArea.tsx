import React, { useRef, useEffect, useId } from 'react';
import './TextArea.css';

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
    label?: string;
    value?: string;
    onChange?: (value: string) => void;
    maxLength?: number;
    hasError?: boolean;
    errorMessage?: string;
    helpMessage?: string;
    autoResize?: boolean;
    rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
    label,
    value = '',
    onChange,
    maxLength,
    hasError = false,
    errorMessage,
    helpMessage,
    autoResize = true,
    rows = 3,
    className = '',
    disabled,
    placeholder,
    ...props
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const generatedId = useId();
    const inputId = props.id ?? generatedId;

    useEffect(() => {
        if (autoResize && textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [value, autoResize]);

    return (
        <div className={`tds-textarea-wrapper ${className}`}>
            {label && <label htmlFor={inputId} className="tds-textarea__label">{label}</label>}
            <div className={[
                'tds-textarea__field',
                hasError ? 'tds-textarea__field--error' : '',
                disabled ? 'tds-textarea__field--disabled' : '',
            ].filter(Boolean).join(' ')}>
                <textarea
                    ref={textareaRef}
                    id={inputId}
                    className="tds-textarea__input"
                    value={value}
                    onChange={e => onChange?.(e.target.value)}
                    rows={rows}
                    maxLength={maxLength}
                    disabled={disabled}
                    placeholder={placeholder}
                    {...props}
                />
                {maxLength && (
                    <div className="tds-textarea__counter">
                        <span className={value.length >= maxLength ? 'tds-textarea__counter--limit' : ''}>
                            {value.length}
                        </span>
                        /{maxLength}
                    </div>
                )}
            </div>
            {hasError && errorMessage && (
                <p className="tds-textarea__error">{errorMessage}</p>
            )}
            {!hasError && helpMessage && (
                <p className="tds-textarea__help">{helpMessage}</p>
            )}
        </div>
    );
};
