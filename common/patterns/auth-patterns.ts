export const AUTH_PATTERNS = {
  REGISTER: 'auth.register',
  LIST_USERS: 'auth.listUsers',
  HEALTH: 'health',
  LOGIN: 'auth.login',
} as const;

export type AuthPattern = (typeof AUTH_PATTERNS)[keyof typeof AUTH_PATTERNS];
