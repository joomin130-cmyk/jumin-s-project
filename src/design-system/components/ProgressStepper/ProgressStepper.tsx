import React from 'react';
import { Check } from 'lucide-react';
import './ProgressStepper.css';

export interface ProgressStepperStep {
    label: string;
    description?: string;
}

export interface ProgressStepperProps {
    steps: ProgressStepperStep[];
    currentStep: number;  // 0-based index
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}

export const ProgressStepper: React.FC<ProgressStepperProps> = ({
    steps,
    currentStep,
    orientation = 'horizontal',
    className = '',
}) => {
    return (
        <ol
            className={`tds-progress-stepper tds-progress-stepper--${orientation} ${className}`}
            aria-label="진행 단계"
        >
            {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;

                return (
                    <li
                        key={index}
                        className={[
                            'tds-progress-stepper__step',
                            isCompleted ? 'tds-progress-stepper__step--completed' : '',
                            isCurrent ? 'tds-progress-stepper__step--current' : '',
                        ].filter(Boolean).join(' ')}
                        aria-current={isCurrent ? 'step' : undefined}
                    >
                        <div className="tds-progress-stepper__indicator-wrapper">
                            <div className="tds-progress-stepper__indicator" aria-hidden="true">
                                {isCompleted ? (
                                    <Check size={14} strokeWidth={2.5} />
                                ) : (
                                    <span className="tds-progress-stepper__indicator-number typography-st11">
                                        {index + 1}
                                    </span>
                                )}
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`tds-progress-stepper__connector ${isCompleted ? 'tds-progress-stepper__connector--completed' : ''}`}
                                    aria-hidden="true"
                                />
                            )}
                        </div>
                        <div className="tds-progress-stepper__label-area">
                            <span className="tds-progress-stepper__label typography-st5">
                                {step.label}
                            </span>
                            {step.description && (
                                <span className="tds-progress-stepper__description typography-st11">
                                    {step.description}
                                </span>
                            )}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
};
