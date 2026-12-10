import { api } from "./api";
export const monitoringService = {
  exam: (examId) => api.get(`/exams/${examId}/monitoring`),
  attemptEvents: (attemptId) => api.get(`/attempts/${attemptId}/events`),
};
