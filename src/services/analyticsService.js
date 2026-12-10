import { api } from "./api";
export const analyticsService = {
  student: () => api.get("/analytics/student"),
  exam: (examId) => api.get(`/analytics/exams/${examId}`),
  admin: () => api.get("/analytics/admin"),
  exportExamCsv: (examId) => api.get(`/analytics/exams/${examId}/export?format=csv`),
};
