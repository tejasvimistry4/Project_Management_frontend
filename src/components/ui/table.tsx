import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

export interface TableColumn<T> {
    key: string;
    header: ReactNode;
    render: (row: T) => ReactNode;
    align?: "left" | "center" | "right";
    headerClassName?: string;
    cellClassName?: string;
}

interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    getRowKey: (row: T) => string;
    loading?: boolean;
    emptyState?: ReactNode;
    onRowClick?: (row: T) => void;
    className?: string;
}

const alignClasses: Record<"left" | "center" | "right", string> = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
};

/**
 * Reusable minimal data table supporting typed columns, loading, and empty states.
 */
export default function Table<T>({
    columns,
    data,
    getRowKey,
    loading = false,
    emptyState,
    onRowClick,
    className = "",
}: TableProps<T>) {
    if (loading) {
        return (
            <div className="flex min-h-48 items-center justify-center rounded-xl border border-slate-200 bg-white">
                <Loader2 className="animate-spin text-blue-600" size={28} />
            </div>
        );
    }

    if (data.length === 0) {
        return (
            emptyState ?? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-sm text-slate-500">
                    No records found.
                </div>
            )
        );
    }

    return (
        <div
            className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs ${className}`}
        >
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium uppercase tracking-wider text-slate-500">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={`whitespace-nowrap px-4 py-3 ${alignClasses[column.align ?? "left"]} ${column.headerClassName ?? ""}`}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">
                        {data.map((row) => (
                            <tr
                                key={getRowKey(row)}
                                onClick={
                                    onRowClick
                                        ? () => onRowClick(row)
                                        : undefined
                                }
                                className={`transition-colors hover:bg-slate-50/70 ${onRowClick ? "cursor-pointer" : ""}`}
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={`px-4 py-3.5 align-middle text-slate-700 ${alignClasses[column.align ?? "left"]} ${column.cellClassName ?? ""}`}
                                    >
                                        {column.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
