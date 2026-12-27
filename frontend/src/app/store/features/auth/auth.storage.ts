const AUTH_TOKEN_KEY = "aigate_access_token";

export const authStorage = {
  getToken: (): string | null => {
    return sessionStorage.getItem(AUTH_TOKEN_KEY);
  },

  setToken: (token: string): void => {
    sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  },

  clearToken: (): void => {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
  },
};
