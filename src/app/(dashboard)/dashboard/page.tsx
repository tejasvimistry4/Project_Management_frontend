"use client";

import Link from "next/link";
import {
    ArrowRight,
    BriefcaseBusiness,
    CheckSquare,
    Clock3,
    Plus,
} from "lucide-react";

import { useAuthStore } from "@/store/auth.store";

const shortcuts = [
    {
        title: "Projects",
        description: "View and manage your projects.",
        href: "/projects",
        icon: BriefcaseBusiness,
    },
    {
        title: "Tasks",
        description: "Organize and track assigned work.",
        href: "/tasks",
        icon: CheckSquare,
    },
    {
        title: "Time tracking",
        description: "Review your timesheets and logged hours.",
        href: "/time-tracking",
        icon: Clock3,
    },
];

export default function DashboardPage() {
    const user = useAuthStore((state) => state.user);

    return (
        <div className="space-y-8">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-700 p-6 text-white sm:p-8">
                <p className="text-sm font-medium text-indigo-100">
                    YOUR WORKSPACE
                </p>

                <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
                    Welcome back{user?.name ? `, ${user.name}` : ""}!
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                    Your workspace is ready. Use the navigation to manage projects,
                    organize tasks, and keep track of your work.
                </p>
            </section>

            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-900">
                        Quick access
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Jump directly to the areas you use most.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {shortcuts.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                        <Icon size={22} />
                                    </span>

                                    <ArrowRight
                                        size={19}
                                        className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />
                                </div>

                                <h3 className="mt-5 font-semibold text-slate-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {item.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Your workspace is set up
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Project and task data will appear here as we connect the
                            documented backend endpoints.
                        </p>
                    </div>

                    <Link
                        href="/projects"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        Explore projects
                        <Plus size={17} />
                    </Link>
                </div>
            </section>
        </div>
    );
}