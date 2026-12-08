import type { UserRole } from "@/types/auth";
import type { ProjectMember } from "@/types/project-member";

export const PROJECT_MANAGEMENT_ROLES: readonly UserRole[] = [
    "ADMIN",
    "PROJECT_MANAGER",
];

export function hasAnyRole(
    role: UserRole | null | undefined,
    allowedRoles: readonly UserRole[],
): boolean {
    if (!role) return false;
    return allowedRoles.includes(role);
}

export function isAdmin(role: UserRole | null | undefined): boolean {
    return role === "ADMIN";
}

export function canManageProjects(role: UserRole | null | undefined): boolean {
    return hasAnyRole(role, PROJECT_MANAGEMENT_ROLES);
}

export function canManageProjectMembers(
    userRole: UserRole | null | undefined,
    isOrgAdmin: boolean,
    members: ProjectMember[],
    userId: string | null | undefined,
): boolean {
    if (isAdmin(userRole) || isOrgAdmin) return true;
    if (!userId) return false;

    return members.some(
        (member) =>
            member.userId === userId &&
            member.projectRole === "PROJECT_MANAGER",
    );
}
