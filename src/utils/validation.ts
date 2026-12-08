export type ValidationResult = string | undefined;

export function validateRequired(
    value: string,
    fieldName: string,
): ValidationResult {
    if (!value.trim()) {
        return `${fieldName} is required.`;
    }

    return undefined;
}

export function validateEmail(value: string): ValidationResult {
    if (!value.trim()) {
        return "Email is required.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value.trim())) {
        return "Please enter a valid email address.";
    }

    return undefined;
}

export function validateMatch(
    value: string,
    compareValue: string,
    fieldName: string,
): ValidationResult {
    if (value !== compareValue) {
        return `${fieldName} do not match.`;
    }

    return undefined;
}

export function validateDateRange(
    startDate: string,
    endDate: string,
    message = "End date cannot be before start date.",
): ValidationResult {
    if (startDate && endDate && endDate < startDate) {
        return message;
    }

    return undefined;
}

export interface LoginFormValues {
    email: string;
    password: string;
}

export interface RegisterFormValues extends LoginFormValues {
    name: string;
    confirmPassword: string;
}

export function validateLoginForm(
    values: LoginFormValues,
): Record<string, string> {
    const errors: Record<string, string> = {};

    const emailError = validateEmail(values.email);
    if (emailError) errors.email = emailError;

    const passwordError = validateRequired(values.password, "Password");
    if (passwordError) errors.password = passwordError;

    return errors;
}

export function validateRegisterForm(
    values: RegisterFormValues,
): Record<string, string> {
    const errors = validateLoginForm(values);

    const nameError = validateRequired(values.name, "Name");
    if (nameError) errors.name = nameError;

    const confirmError =
        validateRequired(values.confirmPassword, "Confirm password") ??
        validateMatch(values.confirmPassword, values.password, "Passwords");
    if (confirmError) errors.confirmPassword = confirmError;

    return errors;
}