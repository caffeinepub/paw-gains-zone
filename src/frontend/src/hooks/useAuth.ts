import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface AuthState {
  isAuthenticated: boolean;
  isInitializing: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
}

/**
 * Wraps useInternetIdentity to expose a clean, app-level auth API.
 */
export function useAuth(): AuthState {
  const { identity, login, clear, isInitializing } = useInternetIdentity();

  const isAuthenticated = !!identity;
  const principal = identity ? identity.getPrincipal().toText() : null;

  return {
    isAuthenticated,
    isInitializing,
    principal,
    login,
    logout: clear,
  };
}
