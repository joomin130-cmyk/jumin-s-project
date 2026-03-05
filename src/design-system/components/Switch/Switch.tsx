import React, { useId } from 'react';
import './Switch.css';

export interface SwitchProps {
    /** 스위치 켜짐/꺼짐 상태 (제어 컴포넌트) */
    checked: boolean;
    /** 상태 변경 시 호출. 새 상태 boolean 값을 인자로 전달합니다. */
    onChange?: (checked: boolean) => void;
    /** `true`이면 상호작용이 불가능하며 opacity가 낮아집니다. */
    disabled?: boolean;
    /** 스위치 크기. small=36×20, medium=50×30, large=60×34 (px) @default 'medium' */
    size?: 'small' | 'medium' | 'large';
    /** `true`이면 터치 시 살짝 압축되는 피드백 효과를 적용합니다. @default true */
    hasTouchEffect?: boolean;
    /** input 요소의 id. 미지정 시 자동 생성됩니다. */
    id?: string;
    /** 스위치 옆에 표시할 텍스트 레이블 */
    label?: string;
}

export const Switch: React.FC<SwitchProps> = ({
    checked,
    onChange,
    disabled = false,
    size = 'medium',
    hasTouchEffect = true,
    id,
    label,
}) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const handleChange = () => {
        if (!disabled) onChange?.(!checked);
    };

    return (
        <label
            className={[
                'tds-switch',
                `tds-switch--size-${size}`,
                checked ? 'tds-switch--checked' : '',
                disabled ? 'tds-switch--disabled' : '',
                hasTouchEffect ? 'tds-switch--touch-effect' : '',
            ].filter(Boolean).join(' ')}
            htmlFor={inputId}
        >
            {label && <span className="tds-switch__label">{label}</span>}
            <input
                id={inputId}
                type="checkbox"
                className="tds-switch__input"
                checked={checked}
                onChange={handleChange}
                disabled={disabled}
                role="switch"
                aria-checked={checked}
            />
            <span className="tds-switch__track" aria-hidden="true">
                <span className="tds-switch__thumb" />
            </span>
        </label>
    );
};
