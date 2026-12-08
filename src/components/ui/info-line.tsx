import type { ReactNode } from "react";

interface InfoLineProps {
    label: string;
    value: ReactNode;
    className?: string;
}

/**
 * Reusable label-value metadata line for detail sidebars.
 */
export default function InfoLine({
    label,
    value,
    className = "",
}: InfoLineProps) {
    return (
        <div className={className || undefined}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 break-all text-sm font-medium text-slate-800">
                {value}
            </p>
        </div>
    );
}
