import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';
import './SearchField.css';

export interface SearchFieldProps {
    value: string;
    onChange: (value: string) => void;
    onSearch?: (value: string) => void;
    placeholder?: string;
    clearable?: boolean;
    disabled?: boolean;
    className?: string;
    autoFocus?: boolean;
}

export const SearchField: React.FC<SearchFieldProps> = ({
    value,
    onChange,
    onSearch,
    placeholder = '검색',
    clearable = true,
    disabled = false,
    className = '',
    autoFocus = false,
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onSearch?.(value);
            inputRef.current?.blur();
        }
    };

    const handleClear = () => {
        onChange('');
        inputRef.current?.focus();
    };

    return (
        <div className={`tds-search-field ${disabled ? 'tds-search-field--disabled' : ''} ${className}`}>
            <Search className="tds-search-field__icon" size={18} aria-hidden="true" />
            <input
                ref={inputRef}
                type="search"
                className="tds-search-field__input"
                value={value}
                onChange={e => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                autoFocus={autoFocus}
                aria-label={placeholder}
            />
            {clearable && value && (
                <button
                    className="tds-search-field__clear"
                    onClick={handleClear}
                    type="button"
                    aria-label="검색어 지우기"
                    tabIndex={-1}
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
};
