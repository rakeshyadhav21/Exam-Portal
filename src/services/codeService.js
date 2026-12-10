import { api } from "./api";
export const codeService = {
  run: (payload) => api.post("/code/run", payload),
  submit: (payload, idempotencyKey) => api.post("/code/submit", payload, {
    headers: { "Idempotency-Key": idempotencyKey },
  }),
  getSubmission: (id) => api.get(`/submissions/${id}`),
  getResults: (id) => api.get(`/submissions/${id}/results`),
};
