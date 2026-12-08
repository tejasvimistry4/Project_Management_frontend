import type { ReactNode } from "react";

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    className?: string;
}

/**
 * Reusable empty-state placeholder for tables, lists, and sections.
 */
export default function EmptyState({
    icon,
    title,
    description,
    action,
    className = "",
}: EmptyStateProps) {
    return (
        <div
            className={`rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center ${className}`}
        >
            {icon && (
                <div className="mx-auto flex justify-center text-slate-400">
                    {icon}
                </div>
            )}

            <h3
                className={`${icon ? "mt-3" : ""} text-base font-semibold text-slate-900`}
            >
                {title}
            </h3>

            {description && (
                <p className="mt-1 text-sm text-slate-500">{description}</p>
            )}

            {action && (
                <div className="mt-4 flex justify-center">{action}</div>
            )}
        </div>
    );
}
