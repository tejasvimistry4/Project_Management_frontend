const dateFormatter = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

export function formatDate(
    value: string | Date | null | undefined,
    fallback = "Not set",
): string {
    if (!value) return fallback;

    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return fallback;

    return dateFormatter.format(date);
}

export function formatDateRange(
    startDate: string | Date | null | undefined,
    endDate: string | Date | null | undefined,
    fallback = "Not set",
    separator = " – ",
): string {
    return `${formatDate(startDate, fallback)}${separator}${formatDate(endDate, fallback)}`;
}

export function toDateInputValue(
    value: string | Date | null | undefined,
): string {
    if (!value) return "";

    if (typeof value === "string") {
        return value.slice(0, 10);
    }

    if (Number.isNaN(value.getTime())) return "";

    return value.toISOString().slice(0, 10);
}
