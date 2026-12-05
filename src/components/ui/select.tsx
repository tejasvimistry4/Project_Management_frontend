import { useId } from "react";
import type { SelectHTMLAttributes, ReactNode } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    hint?: string;
    children: ReactNode;
}

export default function Select({
    label,
    error,
    hint,
    children,
    id,
    className = "",
    ...props
}: SelectProps) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const messageId = `${selectId}-message`;

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={selectId}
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

            <select
                id={selectId}
                aria-invalid={Boolean(error)}
                aria-describedby={error || hint ? messageId : undefined}
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${error
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                    } ${className}`}
                {...props}
            >
                {children}
            </select>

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