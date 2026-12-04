import { useLogto } from "@logto/react";
import { useCallback } from "react";
import useSWR, { type SWRConfiguration } from "swr";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

export function useApiFetch() {
  const { isAuthenticated, getAccessToken } = useLogto();

  return useCallback(
    async <T>(path: string, init?: RequestInit): Promise<T> => {
      const token = isAuthenticated
        ? await getAccessToken(import.meta.env.VITE_LOGTO_API_RESOURCE)
        : undefined;
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}${path}`, {
        ...init,
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          ...(init?.body && { "Content-Type": "application/json" }),
        },
      }).catch(() => {
        throw new ApiError(0, "network_error");
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new ApiError(response.status, body.error ?? "unknown_error");
      return body as T;
    },
    [isAuthenticated, getAccessToken],
  );
}

export function useApi<T>(path: string | null, config?: SWRConfiguration<T, ApiError>) {
  const { isAuthenticated } = useLogto();
  const apiFetch = useApiFetch();
  return useSWR<T, ApiError, [string, boolean] | null>(
    path ? [path, isAuthenticated] : null,
    ([key]) => apiFetch<T>(key),
    config,
  );
}
