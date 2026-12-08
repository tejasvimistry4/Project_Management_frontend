import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    hint?: string;
}

/**
 * Reusable multiline textarea field with label, hint, and error state.
 */
export default function Textarea({
    label,
    error,
    hint,
    id,
    className = "",
    rows = 3,
    ...props
}: TextareaProps) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={textareaId}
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

            <textarea
                id={textareaId}
                rows={rows}
                aria-invalid={Boolean(error)}
                aria-describedby={error || hint ? messageId : undefined}
                className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                    error
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                } ${className}`}
                {...props}
            />

            {(error || hint) && (
                <p
                    id={messageId}
                    className={`mt-1.5 text-xs ${
                        error ? "text-red-600" : "text-slate-500"
                    }`}
                >
                    {error ?? hint}
                </p>
            )}
        </div>
    );
}
