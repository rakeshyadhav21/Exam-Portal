import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ExamInstructions from "./ExamInstructions";
import ExamRoom from "./ExamRoom";
import { examService } from "../../../services/examService";
import { attemptService } from "../../../services/attemptService";

const unwrap = (payload) => {
  let value = payload;
  for (let depth = 0; depth < 4 && value && typeof value === "object" && !Array.isArray(value); depth += 1) {
    const nested = value.data ?? value.attempt ?? value.exam ?? value.result;
    if (!nested || nested === value) break;
    value = nested;
  }
  return value;
};

const normalizeOption = (option, index) => typeof option === "string"
  ? { id: String(index), text: option }
  : { ...option, id: String(option.id ?? option._id ?? option.value ?? index), text: option.text ?? option.label ?? option.value ?? "" };

const normalizeQuestion = (question, index) => ({
  ...question,
  id: String(question.id ?? question._id ?? question.questionId ?? index),
  type: ["multiple", "multiple-choice", "multi"].includes(String(question.type ?? question.questionType).toLowerCase()) ? "multiple" : "single",
  text: question.text ?? question.title ?? question.statement ?? question.question ?? "",
  marks: Number(question.marks ?? question.points ?? 1),
  options: (question.options ?? question.choices ?? []).map(normalizeOption),
});

export function ExamInstructionsRoute() {
  const { examId } = useParams();
  const [exam, setExam] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    examService.get(examId)
      .then((response) => { if (active) setExam(unwrap(response)); })
      .catch((err) => { if (active) setError(err.message || "Unable to load exam details."); });
    return () => { active = false; };
  }, [examId]);

  const startExam = useCallback(async (id) => unwrap(await examService.startAttempt(id)), []);
  if (error) return <div role="alert" className="m-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">{error}</div>;
  if (!exam) return <p role="status" className="m-6 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading exam details…</p>;
  const details = {
    ...exam,
    questions: exam.questionCount ?? exam.questions?.length ?? "—",
    marks: exam.totalMarks ?? exam.marks ?? "—",
  };
  return <ExamInstructions exam={details} onStartExam={startExam}/>;
}

export function StudentAttemptRoute() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    attemptService.get(attemptId)
      .then((response) => { if (active) setAttempt(unwrap(response)); })
      .catch((err) => { if (active) setError(err.message || "Unable to load this exam attempt."); });
    return () => { active = false; };
  }, [attemptId]);

  const saveAnswer = useCallback(async (questionId, response) => {
    await attemptService.saveAnswer(attemptId, questionId, response);
  }, [attemptId]);

  const submitExam = useCallback(async () => {
    const key = globalThis.crypto?.randomUUID?.() ?? `attempt-${attemptId}-${Date.now()}`;
    await attemptService.submit(attemptId, key);
    navigate("/student/submission-status", { replace: true, state: { attemptId } });
  }, [attemptId, navigate]);

  if (error) return <div role="alert" className="m-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">{error}</div>;
  if (!attempt) return <p role="status" className="m-6 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading your attempt…</p>;

  const questions = (attempt.questions ?? attempt.exam?.questions ?? []).map(normalizeQuestion);\n  const answerRecords = attempt.answers ?? attempt.responses ?? {};\n  const initialAnswers = Array.isArray(answerRecords)\n    ? Object.fromEntries(answerRecords.map((item) => [String(item.questionId ?? item.question ?? item.id), item.response ?? item.value ?? item.answer ?? ""]))\n    : Object.fromEntries(Object.entries(answerRecords).map(([id, item]) => [id, item?.response ?? item?.value ?? item?.answer ?? item]));
  const deadline = attempt.deadline ?? attempt.endsAt ?? attempt.expiresAt ?? attempt.endAt;
  const title = attempt.exam?.title ?? attempt.examTitle ?? "Assessment in progress";
  return (
    <ExamRoom
      key={attemptId}
      questions={questions}
      deadline={deadline}
      attemptTitle={title}
      onSaveAnswer={saveAnswer}
      onSubmitExam={submitExam}
    />
  );
}
