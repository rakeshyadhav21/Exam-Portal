export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
export const required = (value) => value !== null && value !== undefined && String(value).trim().length > 0;
export const isPositiveNumber = (value) => Number.isFinite(Number(value)) && Number(value) > 0;
export function validateExam(values) {
  const errors = {};
  if (!required(values.title)) errors.title = "Exam title is required.";
  if (!isPositiveNumber(values.duration)) errors.duration = "Duration must be greater than zero.";
  if (!isPositiveNumber(values.totalMarks)) errors.totalMarks = "Total marks must be greater than zero.";
  if (Number(values.passMarks) > Number(values.totalMarks)) errors.passMarks = "Pass marks cannot exceed total marks.";
  return errors;
}
