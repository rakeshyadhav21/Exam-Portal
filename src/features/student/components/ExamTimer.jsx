import { useEffect, useRef, useState } from "react";
import { Clock3 } from "lucide-react";

const formatTime = (seconds) => {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remainingSeconds = safe % 60;
  return [hours, minutes, remainingSeconds].map((part) => String(part).padStart(2, "0")).join(":");
};

const getRemaining = (deadline, initialSeconds) => {
  if (deadline) {
    const deadlineMs = new Date(deadline).getTime();
    return Number.isFinite(deadlineMs)
      ? Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000))
      : 0;
  }
  return Math.max(0, Math.floor(Number(initialSeconds) || 0));
};

const ExamTimer = ({ deadline, initialSeconds, onExpire }) => {
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.floor(Number(initialSeconds) || 0)));
  const remainingRef = useRef(remaining);
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);
  const configRef = useRef(null);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    const config = `${deadline ?? ""}|${initialSeconds ?? ""}`;
    if (configRef.current !== config) {
      configRef.current = config;
      expiredRef.current = false;
    }

    const syncInitialValue = () => {
      const initial = getRemaining(deadline, initialSeconds);
      remainingRef.current = initial;
      setRemaining(initial);
      if (initial === 0 && !expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current?.();
      }
    };

    const tick = () => {
      const next = deadline
        ? getRemaining(deadline, initialSeconds)
        : Math.max(0, remainingRef.current - 1);
      remainingRef.current = next;
      setRemaining(next);
      if (next === 0 && !expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current?.();
      }
    };

    const initialTimer = window.setTimeout(syncInitialValue, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(timer);
    };
  }, [deadline, initialSeconds]);

  return (
    <div
      role="timer"
      aria-label={`Time remaining ${formatTime(remaining)}`}
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-semibold ${
        remaining <= 300 ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"
      }`}
    >
      <Clock3 size={16} />
      <span aria-live="off">{formatTime(remaining)}</span>
    </div>
  );
};

export default ExamTimer;
