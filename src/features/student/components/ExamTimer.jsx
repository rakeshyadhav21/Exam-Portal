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
  const [remaining, setRemaining] = useState(() => getRemaining(deadline, initialSeconds));
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    expiredRef.current = false;
    setRemaining(getRemaining(deadline, initialSeconds));

    const update = () => {
      setRemaining((current) => {
        const next = deadline
          ? getRemaining(deadline, initialSeconds)
          : Math.max(0, current - 1);

        if (next === 0 && !expiredRef.current) {
          expiredRef.current = true;
          onExpireRef.current?.();
        }
        return next;
      });
    };

    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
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
