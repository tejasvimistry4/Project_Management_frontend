"use client";

import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";

import Button from "@/components/ui/button";

type ModalSize = "sm" | "md" | "lg" | "xl";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    size?: ModalSize;
    children: ReactNode;
    footer?: ReactNode;
}

const sizes: Record<ModalSize, string> = {
    sm: "sm:max-w-md",
    md: "sm:max-w-lg",
    lg: "sm:max-w-2xl",
    xl: "sm:max-w-4xl",
};

export default function Modal({
    open,
    onClose,
    title,
    description,
    size = "lg",
    children,
    footer,
}: ModalProps) {
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        if (!open) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
        >
            <div
                aria-hidden="true"
                onClick={onClose}
                className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            />

            <div
                className={`relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200/80 bg-white shadow-2xl ring-1 ring-slate-900/5 sm:rounded-2xl ${sizes[size]}`}
            >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                        <h2
                            id={titleId}
                            className="truncate text-base font-semibold text-slate-900 sm:text-lg"
                        >
                            {title}
                        </h2>
                        {description && (
                            <p
                                id={descriptionId}
                                className="mt-0.5 text-xs text-slate-500 sm:text-sm"
                            >
                                {description}
                            </p>
                        )}
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="-mr-1.5 -mt-0.5 shrink-0 text-slate-400 hover:text-slate-700"
                    >
                        <X size={18} />
                    </Button>
                </div>

                <div className="overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
                    {children}
                </div>

                {footer && (
                    <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
