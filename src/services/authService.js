import { api, setAccessTokenProvider } from "./api";

let inMemoryAccessToken = null;
setAccessTokenProvider(() => inMemoryAccessToken);

export const authService = {
  async login(credentials) {
    const result = await api.post("/auth/login", credentials);
    inMemoryAccessToken = result.accessToken || null;
    return result;
  },
  async register(payload) { return api.post("/auth/register", payload); },
  async logout() {
    try { return await api.post("/auth/logout", {}); }
    finally { inMemoryAccessToken = null; }
  },
  async refresh() {
    const result = await api.post("/auth/refresh", {});
    inMemoryAccessToken = result.accessToken || null;
    return result;
  },
  async getCurrentUser() {
    try { return await api.get("/auth/me"); }
    catch (error) {
      if (error.status === 401) {
        const refreshed = await this.refresh();
        return refreshed.user ? refreshed : api.get("/auth/me");
      }
      throw error;
    }
  },
  forgotPassword: (payload) => api.post("/auth/forgot-password", payload),
  resetPassword: (payload) => api.post("/auth/reset-password", payload),
  getAccessToken: () => inMemoryAccessToken,
};
