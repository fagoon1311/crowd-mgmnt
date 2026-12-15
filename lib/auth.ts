const TOKEN_KEY = "crowd_management_key";

export function saveToken(token: string) {
  if (typeof window === "undefined") return;

  sessionStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;

  return sessionStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  if (typeof window === "undefined") return;

  sessionStorage.removeItem(TOKEN_KEY);
}