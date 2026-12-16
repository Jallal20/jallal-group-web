import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sessionAccount } from "@/lib/appwrite";
import { env, isAppwriteConfigured } from "@/lib/env";
import { ADMIN_SESSION_COOKIE } from "@/lib/session";
import type {
  AdminPermission,
  AdminRole,
  AdminUser,
} from "@/lib/types";
import {
  ROLE_PERMISSIONS,
  MODULE_PERMISSIONS,
  labelToRole,
} from "@/lib/types";

export { ADMIN_SESSION_COOKIE };
export type { AdminPermission, AdminRole, AdminUser };

/**
 * Resolve the roles and permissions for an account based on its labels. The
 * "admin" (super admin) role implies every permission. Emails listed in
 * ADMIN_EMAILS are treated as Super Admins even without the label.
 */
function resolveRolesAndPermissions(
  labels: string[],
  emailIsAdmin: boolean,
): {
  roles: AdminRole[];
  permissions: AdminPermission[];
  isSuperAdmin: boolean;
} {
  const roles = labels
    .map(labelToRole)
    .filter((role): role is AdminRole => role !== null);

  const isSuperAdmin = emailIsAdmin || roles.includes("admin");

  const permissions = isSuperAdmin
    ? Object.values(ROLE_PERMISSIONS).flat()
    : Array.from(
        new Set(roles.flatMap((role) => ROLE_PERMISSIONS[role] ?? [])),
      );

  return { roles, permissions, isSuperAdmin };
}

export async function readSessionSecret(): Promise<string | null> {
  const store = await cookies();
  return store.get(ADMIN_SESSION_COOKIE)?.value ?? null;
}

function hasAdminRole(user: {
  email: string;
  labels?: string[] | null;
}): boolean {
  // Any recognised role label grants access — sub-admins (e.g.
  // "content-editor") authenticate exactly like the Super Admin and are
  // restricted by permissions resolved in getCurrentAdmin().
  if (user.labels?.some((label) => labelToRole(label) !== null)) return true;
  return env.adminEmails.includes(user.email.toLowerCase());
}

/**
 * Validates the admin session cookie against Appwrite and confirms the
 * account carries admin authority. Returns null when not authenticated.
 *
 * This is the single source of truth for admin authorisation: every admin
 * route calls it server-side, so hiding links in the UI is never the control.
 */
export async function getCurrentAdmin(): Promise<AdminUser | null> {
  if (!isAppwriteConfigured()) return null;

  const secret = await readSessionSecret();
  if (!secret) return null;

  try {
    const account = sessionAccount(secret);
    const user = await account.get();

    // Suspended accounts lose all access immediately, even mid-session.
    if (user.status === false) return null;

    if (!hasAdminRole(user)) return null;

    const emailIsAdmin = env.adminEmails.includes(user.email.toLowerCase());
    const { roles, permissions, isSuperAdmin } = resolveRolesAndPermissions(
      user.labels ?? [],
      emailIsAdmin,
    );

    return {
      id: user.$id,
      email: user.email,
      name: user.name || user.email,
      labels: user.labels ?? [],
      roles,
      permissions,
      isSuperAdmin,
    };
  } catch (error) {
    // Session validation failed (expired, revoked, or Appwrite unreachable).
    // Never log the session secret — only the failure reason.
    console.error(
      "[auth] getCurrentAdmin session check failed:",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
}

/** Server-side guard for every admin page and action. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/**
 * Returns true when the admin holds the given permission. Server-side only.
 */
export function hasPermission(
  admin: AdminUser,
  permission: AdminPermission,
): boolean {
  return admin.isSuperAdmin || admin.permissions.includes(permission);
}

/**
 * Server-side guard: redirects to login when unauthenticated, or to a
 * forbidden page when the admin lacks the required permission.
 */
export async function requirePermission(
  permission: AdminPermission,
): Promise<AdminUser> {
  const admin = await requireAdmin();
  if (!hasPermission(admin, permission)) {
    redirect("/admin/forbidden");
  }
  return admin;
}

/**
 * Returns the subset of sidebar modules the admin is authorised to see.
 */
export function authorisedModules(admin: AdminUser): string[] {
  return Object.entries(MODULE_PERMISSIONS).filter(
    ([, permission]) => hasPermission(admin, permission),
  ).map(([module]) => module);
}
