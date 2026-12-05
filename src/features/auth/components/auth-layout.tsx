import Link from "next/link";
import { Layers3 } from "lucide-react";

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    description: string;
    footerText: string;
    footerLinkText: string;
    footerLinkHref: string;
}

export default function AuthLayout({
    children,
    title,
    description,
    footerText,
    footerLinkText,
    footerLinkHref,
}: AuthLayoutProps) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md">
                <Link
                    href="/"
                    className="mb-8 flex items-center justify-center gap-2"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <Layers3 size={23} />
                    </span>
                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                        ProjectFlow
                    </span>
                </Link>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-7 text-center">
                        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            {description}
                        </p>
                    </div>

                    {children}

                    <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
                        {footerText}{" "}
                        <Link
                            href={footerLinkHref}
                            className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            {footerLinkText}
                        </Link>
                    </div>
                </section>

                <p className="mt-6 text-center text-xs text-slate-400">
                    ProjectFlow · Project Management Platform
                </p>
            </div>
        </main>
    );
}