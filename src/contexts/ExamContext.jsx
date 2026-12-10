/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const ExamContext = createContext(null);

export function ExamProvider({ children }) {
  const [activeExam, setActiveExam] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [examStatus, setExamStatus] = useState("idle"); // idle | instructions | in-progress | submitted
  const remainingRef = useRef(null);

  useEffect(() => {
    if (examStatus !== "in-progress" || remainingRef.current === null) return undefined;

    const timerId = window.setInterval(() => {
      const next = Math.max(0, remainingRef.current - 1);
      remainingRef.current = next;
      setRemainingSeconds(next);
      if (next === 0) {
        window.clearInterval(timerId);
        setExamStatus("submitted");
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [examStatus]);

  const loadExam = useCallback((exam) => {
    setActiveExam(exam);
    remainingRef.current = null;
    setRemainingSeconds(null);
    setExamStatus("instructions");
  }, []);

  const startExam = useCallback((durationInMinutes) => {
    const minutes = Number(durationInMinutes);
    if (!Number.isFinite(minutes) || minutes <= 0) {
      throw new Error("Exam duration must be a positive number of minutes.");
    }
    const seconds = Math.floor(minutes * 60);
    remainingRef.current = seconds;
    setRemainingSeconds(seconds);
    setExamStatus("in-progress");
  }, []);

  const setTimeRemaining = useCallback((seconds) => {
    const value = Number(seconds);
    if (!Number.isFinite(value) || value < 0) {
      throw new Error("Remaining time must be a non-negative number of seconds.");
    }
    const next = Math.floor(value);
    remainingRef.current = next;
    setRemainingSeconds(next);
    if (next === 0) setExamStatus("submitted");
  }, []);

  const submitExam = useCallback(() => setExamStatus("submitted"), []);
  const clearExam = useCallback(() => {
    setActiveExam(null);
    remainingRef.current = null;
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
