import { z } from "zod";

export const authRoleSchema = z.enum(["MEMBER", "HOST", "ADMIN"]);
export type AuthRole = z.infer<typeof authRoleSchema>;

export const me = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().email(),
  createdAt: z.string(),
});

export const meSchema = z.object({
  user: me,
});

export const loginPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const registerPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
  role: z.string().default("MEMBER"),
});

export type MeUser = z.infer<typeof me>;
export type MeResponse = z.infer<typeof meSchema>;
export type LoginPayload = z.infer<typeof loginPayloadSchema>;
export type RegisterPayload = z.infer<typeof registerPayloadSchema>;

export type AuthUser = MeUser & {
  name?: string | null;
  role?: AuthRole | string;
};

export type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};
