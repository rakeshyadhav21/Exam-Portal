import { api } from "./api";
export const userService = {
  list: (params = "") => api.get(`/users${params ? `?${params}` : ""}`),
  get: (id) => api.get(`/users/${id}`),
  update: (id, payload) => api.put(`/users/${id}`, payload),
  setStatus: (id, status) => api.patch(`/users/${id}/status`, { status }),
  import: (payload) => api.post("/users/import", payload),
};
