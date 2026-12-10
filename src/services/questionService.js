import { api } from "./api";
export const questionService = {
  list: (params = "") => api.get(`/questions${params ? `?${params}` : ""}`),
  get: (id) => api.get(`/questions/${id}`),
  create: (payload) => api.post("/questions", payload),
  update: (id, payload) => api.put(`/questions/${id}`, payload),
  import: (payload) => api.post("/questions/import", payload),
  listTestCases: (questionId) => api.get(`/questions/${questionId}/test-cases`),
  saveTestCases: (questionId, payload) => api.put(`/questions/${questionId}/test-cases`, payload),
};
