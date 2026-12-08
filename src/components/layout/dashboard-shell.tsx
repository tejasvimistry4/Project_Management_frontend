"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Bell,
    BriefcaseBusiness,
    Building2,
    CheckSquare,
    CircleHelp,
    Clock3,
    LayoutDashboard,
    LogOut,
    Menu,
    Settings,
    X,
} from "lucide-react";

import BrandLogo from "@/components/common/brand-logo";
import Button from "@/components/ui/button";
import { useAuthStore } from "@/store/auth.store";
import { authService } from "@/services/auth/auth.service";
import { isAdmin } from "@/utils/permissions";
import { getInitials } from "@/utils/string";

interface DashboardShellProps {
    children: ReactNode;
}

const navigation = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard, adminOnly: false },
    { label: "Organizations", href: "/organizations", icon: Building2, adminOnly: true },
    { label: "Projects", href: "/projects", icon: BriefcaseBusiness, adminOnly: false },
    { label: "Tasks", href: "/tasks", icon: CheckSquare, adminOnly: false },
    { label: "Time tracking", href: "/time-tracking", icon: Clock3, adminOnly: false },
    { label: "Notifications", href: "/notifications", icon: Bell, adminOnly: false },
];

export default function DashboardShell({
    children,
}: DashboardShellProps) {
    const router = useRouter();
    const pathname = usePathname();

    const user = useAuthStore((state) => state.user);
    const accessToken = useAuthStore((state) => state.accessToken);
    const refreshToken = useAuthStore((state) => state.refreshToken);
    const clearSession = useAuthStore((state) => state.clearSession);

    const [isReady, setIsReady] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        const unsubscribe = useAuthStore.persist.onFinishHydration(() => {
            setIsReady(true);
        });

        if (useAuthStore.persist.hasHydrated()) {
            void Promise.resolve().then(() => setIsReady(true));
        }

        return unsubscribe;
    }, []);

    useEffect(() => {
        if (isReady && !accessToken) {
            router.replace("/login");
        }
    }, [isReady, accessToken, router]);

    useEffect(() => {
        void Promise.resolve().then(() => setMobileMenuOpen(false));
    }, [pathname]);

    function handleLogout() {
        setIsLoggingOut(true);

        if (refreshToken) {
            void authService.logout(refreshToken).catch((error: unknown) => {
                console.warn(
                    "Logout request failed:",
                    error instanceof Error ? error.message : error,
                );
            });
        }

        clearSession();
        router.replace("/login");
    }

    if (!isReady || !accessToken) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
            </div>
        );
    }

    const initials = getInitials(user?.name ?? "") || "U";

    const sidebar = (
        <div className="flex h-full flex-col bg-slate-950 text-slate-300">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                <BrandLogo href="/dashboard" size="sm" tone="light" />

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-slate-400 hover:bg-white/10 lg:hidden"
                    aria-label="Close navigation"
                >
                    <X size={20} />
                </Button>
            </div>

            <div className="px-4 pb-3 pt-6">
                <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Workspace
                </p>
            </div>

            <nav className="flex-1 space-y-1 px-3">
                {navigation
                    .filter((item) => !item.adminOnly || isAdmin(user?.role))
                    .map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            pathname === item.href ||
                            (item.href !== "/dashboard" &&
                                pathname.startsWith(item.href));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                    ? "bg-indigo-600 text-white"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon size={19} />
                                {item.label}
                            </Link>
                        );
                    })}
            </nav>

            <div className="space-y-1 border-t border-white/10 p-3">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
                >
                    <Settings size={19} />
                    Settings
                </Link>

                <Link
                    href="/help"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
                >
                    <CircleHelp size={19} />
                    Help
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
                {sidebar}
            </aside>

            {/* Mobile sidebar */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div
                        aria-hidden="true"
                        onClick={() => setMobileMenuOpen(false)}
                        className="absolute inset-0 bg-black/50"
                    />
                    <aside className="relative h-full w-72 max-w-[85vw]">
                        {sidebar}
                    </aside>
                </div>
            )}

            <div className="lg:pl-64">
                {/* Header */}
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(true)}
                            className="lg:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={21} />
                        </Button>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Workspace
                            </p>
                            <p className="hidden text-xs text-slate-400 sm:block">
                                Manage your work in one place
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-semibold text-slate-800">
                                {user?.name ?? "User"}
                            </p>
                            <p className="text-xs text-slate-500">
                                {user?.role?.replaceAll("_", " ") ?? ""}
                            </p>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                            {initials}
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            title="Sign out"
                            aria-label="Sign out"
                            className="text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                            <LogOut size={19} />
                        </Button>
                    </div>
                </header>

                {/* Main content */}
                <main className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}