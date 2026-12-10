import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ExamContext = createContext(null);

export function ExamProvider({ children }) {
  const [activeExam, setActiveExam] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [examStatus, setExamStatus] = useState("idle"); // idle | instructions | in-progress | submitted

  useEffect(() => {
    if (examStatus !== "in-progress" || remainingSeconds === null) return undefined;
    const timerId = window.setInterval(() => {
      setRemainingSeconds(current => {
        if (current === null || current <= 1) {
          window.clearInterval(timerId);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [examStatus, remainingSeconds === null]);

  useEffect(() => {
    if (examStatus === "in-progress" && remainingSeconds === 0) {
      setExamStatus("submitted");
    }
  }, [examStatus, remainingSeconds]);

  const loadExam = useCallback((exam) => {
    setActiveExam(exam);
    setRemainingSeconds(null);
    setExamStatus("instructions");
  }, []);

  const startExam = useCallback((durationInMinutes) => {
    const seconds = Math.max(0, Math.floor(Number(durationInMinutes) * 60));
    setRemainingSeconds(seconds);
    setExamStatus(seconds > 0 ? "in-progress" : "submitted");
  }, []);

  const setTimeRemaining = useCallback((seconds) => {
    setRemainingSeconds(Math.max(0, Math.floor(Number(seconds))));
  }, []);

  const submitExam = useCallback(() => setExamStatus("submitted"), []);
  const clearExam = useCallback(() => {
    setActiveExam(null);
    setRemainingSeconds(null);
    setExamStatus("idle");
  }, []);

  const value = useMemo(() => ({
    activeExam, remainingSeconds, examStatus, loadExam, startExam,
    setTimeRemaining, submitExam, clearExam,
  }), [activeExam, remainingSeconds, examStatus, loadExam, startExam, setTimeRemaining, submitExam, clearExam]);

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
}

export function useExam() {
  const value = useContext(ExamContext);
  if (!value) throw new Error("useExam must be used inside ExamProvider.");
  return value;
}
