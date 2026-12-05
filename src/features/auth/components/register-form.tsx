"use client";

import { useState } from "react";
import Link from "next/link";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import { getApiErrorMessage } from "@/utils/api-error";
import { validateRegisterForm } from "@/utils/validation";
import { authService } from "@/services/auth/auth.service";
import { USER_ROLES, type UserRole } from "@/types/auth";

export function RegisterForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState<UserRole>("DEVELOPER");

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverError, setServerError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setServerError("");
        setSuccessMessage("");

        const nextErrors = validateRegisterForm({
            name,
            email,
            password,
            confirmPassword,
        });
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setIsLoading(true);

        try {
            await authService.register({
                name,
                email,
                password,
                role,
            });

            setSuccessMessage(
                "Your account has been created. You can now sign in.",
            );

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setRole("DEVELOPER");
            setErrors({});
        } catch (error) {
            setServerError(
                getApiErrorMessage(
                    error,
                    "Unable to create your account. Please try again.",
                ),
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Full name"
                name="name"
                placeholder="Alex Developer"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                error={errors.name}
            />

            <Input
                label="Email address"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={errors.email}
            />

            <Input
                label="Password"
                name="password"
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={errors.password}
            />

            <Input
                label="Confirm password"
                name="confirmPassword"
                type="password"
                placeholder="Enter your password again"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                error={errors.confirmPassword}
            />

            <Select
                label="Account role"
                name="role"
                value={role}
                onChange={(event) => setRole(event.target.value as UserRole)}
            >
                {USER_ROLES.map((userRole) => (
                    <option key={userRole} value={userRole}>
                        {userRole.replaceAll("_", " ")}
                    </option>
                ))}
            </Select>

            {serverError && (
                <p role="alert" className="text-sm text-red-600">
                    {serverError}
                </p>
            )}

            {successMessage && (
                <p role="status" className="text-sm text-green-700">
                    {successMessage}{" "}
                    <Link href="/login" className="font-medium underline">
                        Sign in
                    </Link>
                </p>
            )}

            <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                loadingText="Creating account..."
            >
                Create account
            </Button>

        </form>
    );
}