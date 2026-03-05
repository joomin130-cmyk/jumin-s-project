import React, { useState, useId } from 'react';
import { XCircle, Eye, EyeOff } from 'lucide-react';
import './TextField.css';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'suffix'> {
    label?: React.ReactNode;
    labelOption?: 'sustain' | 'appear';
    hasError?: boolean;
    errorMessage?: string;
    helpMessage?: string;
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    right?: React.ReactNode;
    clearable?: boolean;
    onClear?: () => void;
    variant?: 'box' | 'line' | 'big' | 'hero';
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
    (
        {
            label,
            labelOption = 'sustain',
            hasError = false,
            errorMessage,
            helpMessage,
            prefix,
            suffix,
            right,
            clearable = false,
            onClear,
            variant = 'box',
            type = 'text',
            className = '',
            value,
            onChange,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [passwordVisible, setPasswordVisible] = useState(false);
        const generatedId = useId();
        const inputId = props.id ?? generatedId;
        const errorId = `${inputId}-error`;
        const helpId = `${inputId}-help`;

        const isPassword = type === 'password';
        const inputType = isPassword ? (passwordVisible ? 'text' : 'password') : type;

        const hasValue = Boolean(value);
        const showLabel = labelOption === 'sustain' || (labelOption === 'appear' && hasValue);
        const showClear = clearable && hasValue && focused;

        const classNames = [
            'tds-text-field',
            `tds-text-field--${variant}`,
            hasError ? 'tds-text-field--error' : '',
            focused ? 'tds-text-field--focused' : '',
            props.disabled ? 'tds-text-field--disabled' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className={classNames}>
                {label && showLabel && (
                    <label
                        htmlFor={inputId}
                        className="tds-text-field__label typography-st8"
                    >
                        {label}
                    </label>
                )}

                <div className={`tds-text-field__input-container ${focused ? 'tds-text-field__input-container--focused' : ''}`}>
                    {prefix && <span className="tds-text-field__prefix typography-t6">{prefix}</span>}

                    <input
                        ref={ref}
                        id={inputId}
                        type={inputType}
                        className="tds-text-field__input typography-t6"
                        value={value}
                        onChange={onChange}
                        onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
                        onBlur={(e) => {
                            setTimeout(() => setFocused(false), 150);
                            props.onBlur?.(e);
                        }}
                        aria-invalid={hasError || undefined}
                        aria-describedby={
                            hasError && errorMessage
                                ? errorId
                                : !hasError && helpMessage
                                    ? helpId
                                    : undefined
                        }
                        {...props}
                    />

                    {suffix && <span className="tds-text-field__suffix typography-t6">{suffix}</span>}

                    <div className="tds-text-field__right">
                        {showClear && (
                            <button
                                type="button"
                                className="tds-text-field__clear-btn"
                                onClick={onClear}
                                tabIndex={-1}
                                aria-label="입력 초기화"
                            >
                                <XCircle size={20} />
                            </button>
                        )}
                        {isPassword && (
                            <button
                                type="button"
                                className="tds-text-field__password-btn"
                                onClick={() => setPasswordVisible(!passwordVisible)}
                                tabIndex={-1}
                                aria-label={passwordVisible ? '비밀번호 숨기기' : '비밀번호 보기'}
                            >
                                {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        )}
                        {right && <div className="tds-text-field__custom-right">{right}</div>}
                    </div>
                </div>

                {hasError && errorMessage && (
                    <div id={errorId} className="tds-text-field__error-message typography-st11" role="alert">
                        {errorMessage}
                    </div>
                )}
                {!hasError && helpMessage && (
                    <div id={helpId} className="tds-text-field__help-message typography-st11">
                        {helpMessage}
                    </div>
                )}
            </div>
        );
    }
);

TextField.displayName = 'TextField';
