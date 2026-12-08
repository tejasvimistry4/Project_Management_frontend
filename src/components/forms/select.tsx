import { useId } from "react";
import type { SelectHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type SelectSize = "sm" | "md";

interface SelectProps extends Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    "size"
> {
    label?: string;
    error?: string;
    hint?: string;
    size?: SelectSize;
    containerClassName?: string;
    children: ReactNode;
}

const sizeClasses: Record<SelectSize, string> = {
    sm: "h-9 border-slate-200 bg-slate-50/40 pl-3 pr-8 text-sm text-slate-700",
    md: "border-slate-300 bg-white pl-4 pr-10 py-3 text-sm text-slate-900",
};

export default function Select({
    label,
    error,
    hint,
    size = "md",
    containerClassName = "",
    children,
    id,
    className = "",
    ...props
}: SelectProps) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const messageId = `${selectId}-message`;

    return (
        <div className={`w-full ${containerClassName}`}>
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

            <div className="relative">
                <select
                    id={selectId}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error || hint ? messageId : undefined}
                    className={`w-full appearance-none rounded-lg border outline-none transition focus:bg-white focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                        sizeClasses[size]
                    } ${
                        error
                            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                            : "focus:border-indigo-500 focus:ring-indigo-100"
                    } ${className}`}
                    {...props}
                >
                    {children}
                </select>

                <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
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