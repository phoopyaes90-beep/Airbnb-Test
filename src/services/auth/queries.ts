import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  meSchema,
  type LoginPayload,
  type RegisterPayload,
} from "./schema";
import authApi from "../api";

export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
};

const TOKEN_KEY = "auth_token";

function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function setStoredToken(token: string | undefined) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function extractToken(res: unknown): string | undefined {
  if (!res || typeof res !== "object") return undefined;
  const obj = res as {
    accessToken?: string;
    token?: string;
    data?: { accessToken?: string; token?: string };
  };
  return obj.accessToken ?? obj.token ?? obj.data?.accessToken ?? obj.data?.token;
}

export function useMeQuery() {
  const hasToken = Boolean(getStoredToken());

  return useQuery({
    queryKey: authKeys.me(),
    enabled: hasToken,
    retry: false,
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      const { data } = await authApi.get("/auth/me");
      const parsed = meSchema.safeParse(data);
      return parsed.success ? parsed.data.user : data;
    },
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await authApi.post("/auth/login", payload);
      return data;
    },
    onSuccess: async (res) => {
      const token = extractToken(res);
      if (token) {
        setStoredToken(token);
      }

      await queryClient.invalidateQueries({
        queryKey: authKeys.me(),
      });
    },
  });
}

export function useRegisterMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const { data } = await authApi.post("/auth/register", payload);
      return data;
    },
    onSuccess: async (res) => {
      const token = extractToken(res);
      if (token) {
        setStoredToken(token);
      }

      await queryClient.invalidateQueries({
        queryKey: authKeys.me(),
      });
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      clearStoredToken();
      await authApi.post("/auth/logout").catch(() => {});
    },
    onSuccess: () => {
      queryClient.setQueryData(authKeys.me(), null);
      queryClient.removeQueries({ queryKey: authKeys.me() });
    },
  });
}
