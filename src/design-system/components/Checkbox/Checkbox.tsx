import React, { useState, useId } from 'react';
import { Check } from 'lucide-react';
import './Checkbox.css';

export interface CheckboxProps {
    /** 체크 상태 (제어 컴포넌트). 미지정 시 비제어 모드로 동작합니다. */
    checked?: boolean;
    /** 비제어 모드의 초기 체크 상태. @default false */
    defaultChecked?: boolean;
    /** 체크 상태 변경 시 호출. 새 상태 boolean 값을 인자로 전달합니다. */
    onChange?: (checked: boolean) => void;
    /** `true`이면 클릭이 막히고 shake 애니메이션이 재생됩니다. */
    disabled?: boolean;
    /** 체크박스의 크기(px). Circle은 원 지름, Line은 아이콘 크기를 의미합니다. @default 24 */
    size?: number;
    /** 네이티브 input type. `'radio'`로 설정하면 라디오 버튼처럼 동작합니다. @default 'checkbox' */
    inputType?: 'checkbox' | 'radio';
    /** 폼 제출 시 사용할 value */
    value?: string;
    /** 같은 name을 가진 체크박스를 그룹으로 묶습니다. */
    name?: string;
    /** 스크린리더용 레이블. 인접한 텍스트가 없을 때 지정하세요. */
    'aria-label'?: string;
    className?: string;
}

const useSharedCheckbox = ({
    checked: externalChecked,
    defaultChecked = false,
    onChange,
    disabled = false,
}: CheckboxProps) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const [isShaking, setIsShaking] = useState(false);

    const isControlled = externalChecked !== undefined;
    const checked = isControlled ? externalChecked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (disabled) return;

        const newChecked = e.target.checked;
        if (!isControlled) {
            setInternalChecked(newChecked);
        }
        onChange?.(newChecked);
    };

    const handleContainerClick = (e: React.MouseEvent) => {
        if (disabled) {
            e.preventDefault();
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 300);
        }
    };

    return { checked, handleChange, handleContainerClick, isShaking };
};

export const Circle = React.forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            size = 24,
            inputType = 'checkbox',
            disabled = false,
            className = '',
            'aria-label': ariaLabel,
            ...props
        },
        ref
    ) => {
        const { checked, handleChange, handleContainerClick, isShaking } = useSharedCheckbox({ disabled, ...props });
        const generatedId = useId();
        const inputId = (props as any).id ?? generatedId;

        const classNames = [
            'tds-checkbox',
            'tds-checkbox--circle',
            checked ? 'tds-checkbox--checked' : '',
            disabled ? 'tds-checkbox--disabled' : '',
            isShaking ? 'tds-checkbox--shake' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div
                className={classNames}
                style={{ width: size, height: size }}
                onClick={handleContainerClick}
            >
                <input
                    ref={ref}
                    id={inputId}
                    type={inputType}
                    className="tds-checkbox__input"
                    checked={checked}
                    onChange={handleChange}
                    disabled={disabled}
                    aria-label={ariaLabel}
                    aria-checked={checked}
                    {...(props as any)}
                />
                <div className="tds-checkbox__circle-bg">
                    <Check className="tds-checkbox__circle-icon" size={size * 0.6} strokeWidth={3} />
                </div>
            </div>
        );
    }
);

Circle.displayName = 'Checkbox.Circle';

export const Line = React.forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            size = 24,
            inputType = 'checkbox',
            disabled = false,
            className = '',
            'aria-label': ariaLabel,
            ...props
        },
        ref
    ) => {
        const { checked, handleChange, handleContainerClick, isShaking } = useSharedCheckbox({ disabled, ...props });
        const generatedId = useId();
        const inputId = (props as any).id ?? generatedId;

        const classNames = [
            'tds-checkbox',
            'tds-checkbox--line',
            checked ? 'tds-checkbox--checked' : '',
            disabled ? 'tds-checkbox--disabled' : '',
            isShaking ? 'tds-checkbox--shake' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div
                className={classNames}
                style={{ width: size, height: size }}
                onClick={handleContainerClick}
            >
                <input
                    ref={ref}
                    id={inputId}
                    type={inputType}
                    className="tds-checkbox__input"
                    checked={checked}
                    onChange={handleChange}
                    disabled={disabled}
                    aria-label={ariaLabel}
                    aria-checked={checked}
                    {...(props as any)}
                />
                <Check className="tds-checkbox__line-icon" size={size} strokeWidth={3} />
            </div>
        );
    }
);

Line.displayName = 'Checkbox.Line';

export const Checkbox = {
    Circle,
    Line,
};
