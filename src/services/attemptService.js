import { api } from "./api";
export const attemptService = {
  get: (attemptId) => api.get(`/attempts/${attemptId}`),
  saveAnswer: (attemptId, questionId, response, version) =>
    api.put(`/attempts/${attemptId}/answers/${questionId}`, { response, version }),
  submit: (attemptId, idempotencyKey) =>
    api.post(`/attempts/${attemptId}/submit`, {}, { headers: { "Idempotency-Key": idempotencyKey } }),
  events: (attemptId, payload) => api.post(`/attempts/${attemptId}/events`, payload),
};
