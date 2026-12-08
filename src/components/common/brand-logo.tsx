import Link from "next/link";
import { Layers3 } from "lucide-react";

import { APP_NAME } from "@/constants/app";

interface BrandLogoProps {
    href?: string;
    size?: "sm" | "md";
    tone?: "dark" | "light";
    className?: string;
}

const sizeConfig = {
    sm: {
        box: "h-8 w-8 rounded-lg",
        icon: 18,
        text: "text-lg",
    },
    md: {
        box: "h-10 w-10 rounded-xl",
        icon: 23,
        text: "text-2xl",
    },
};

export default function BrandLogo({
    href = "/",
    size = "md",
    tone = "dark",
    className = "",
}: BrandLogoProps) {
    const styles = sizeConfig[size];
    const textTone = tone === "light" ? "text-white" : "text-slate-900";

    return (
        <Link
            href={href}
            className={`inline-flex items-center justify-center gap-2 ${className}`}
        >
            <span
                className={`flex items-center justify-center bg-indigo-600 text-white ${styles.box}`}
            >
                <Layers3 size={styles.icon} />
            </span>
            <span
                className={`font-bold tracking-tight ${textTone} ${styles.text}`}
            >
                {APP_NAME}
            </span>
        </Link>
    );
}
