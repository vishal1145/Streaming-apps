export const ROLES = ["VIEWER", "ADMIN", "SUPER_ADMIN"] as const;

export const ROLE_RANK = { VIEWER: 0, ADMIN: 1, SUPER_ADMIN: 2 } as const satisfies Record<
  (typeof ROLES)[number],
  number
>;
