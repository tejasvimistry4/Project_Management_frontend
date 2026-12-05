import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    leftElement?: ReactNode;
    rightElement?: ReactNode;
}

export default function Input({
    label,
    error,
    hint,
    leftElement,
    rightElement,
    id,
    className = "",
    ...props
}: InputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={inputId}
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    {label}
                    {props.required && (
                        <span className="ml-1 text-red-500" aria-hidden="true">
                            *
                        </span>
                    )}
                </label>
            )}

            <div className="relative">
                {leftElement && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {leftElement}
                    </span>
                )}

                <input
                    id={inputId}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error || hint ? messageId : undefined}
                    className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${error
                            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                        } ${leftElement ? "pl-10" : ""} ${rightElement ? "pr-10" : ""
                        } ${className}`}
                    {...props}
                />

                {rightElement && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {rightElement}
                    </span>
                )}
            </div>

            {(error || hint) && (
                <p
                    id={messageId}
                    className={`mt-1.5 text-xs ${error ? "text-red-600" : "text-slate-500"
                        }`}
                >
                    {error ?? hint}
                </p>
            )}
        </div>
    );
}