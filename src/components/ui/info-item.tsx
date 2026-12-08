import type { ReactNode } from "react";

interface InfoItemProps {
    icon: ReactNode;
    label: string;
    value: ReactNode;
    className?: string;
}

/**
 * Reusable key-value metadata row with a leading icon.
 */
export default function InfoItem({
    icon,
    label,
    value,
    className = "",
}: InfoItemProps) {
    return (
        <div className={`flex items-start gap-3 ${className}`.trim()}>
            <span className="mt-0.5 text-slate-400">{icon}</span>
            <div>
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                    {value}
                </p>
            </div>
        </div>
    );
}
