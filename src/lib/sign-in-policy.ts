// Who may sign in with Google (pure — no I/O). Company addresses sign
// themselves up on first use; anyone else must already have been added by an
// admin as an external user. Removed access blocks either kind.
export type SignInDecision =
  | { action: "sign-in" }
  | { action: "create" }
  | { action: "reject"; reason: "domain" | "revoked" };

export function decideSignIn({
  email,
  emailVerified,
  allowedDomain,
  existing,
}: {
  email: string;
  emailVerified: boolean;
  allowedDomain: string;
  existing: { isExternal: boolean; accessRevokedAt: Date | null } | null;
}): SignInDecision {
  if (!emailVerified) return { action: "reject", reason: "domain" };
  if (existing?.accessRevokedAt) return { action: "reject", reason: "revoked" };

  const domain = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
  if (domain === allowedDomain.toLowerCase()) {
    return existing ? { action: "sign-in" } : { action: "create" };
  }
  return existing?.isExternal ? { action: "sign-in" } : { action: "reject", reason: "domain" };
}
