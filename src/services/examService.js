import { api } from "./api";
export const examService = {
  list: (params = "") => api.get(`/exams${params ? `?${params}` : ""}`),
  get: (id) => api.get(`/exams/${id}`),
  create: (payload) => api.post("/exams", payload),
  update: (id, payload) => api.put(`/exams/${id}`, payload),
  publish: (id) => api.post(`/exams/${id}/publish`, {}),
  assign: (id, payload) => api.post(`/exams/${id}/assign`, payload),
  startAttempt: (id) => api.post(`/exams/${id}/attempts`, {}),
};
