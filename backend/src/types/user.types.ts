export type User = {
  id: number;
  email: string;
  passwordHash: string;
};

export type AuthUserPayload = {
  userId: number;
  email: string;
};