import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

const formatTime = (seconds) => {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remainingSeconds = safe % 60;
  return [hours, minutes, remainingSeconds].map((part) => String(part).padStart(2, "0")).join(":");
};

const ExamTimer = ({ deadline, initialSeconds, onExpire }) => {
  const [remaining, setRemaining] = useState(() => {
    if (deadline) return Math.max(0, Math.floor((new Date(deadline).getTime() - Date.now()) / 1000));
    return Math.max(0, initialSeconds ?? 0);
  });

  useEffect(() => {
    const update = () => {
      const next = deadline
        ? Math.max(0, Math.floor((new Date(deadline).getTime() - Date.now()) / 1000))
        : Math.max(0, remaining - 1);
      setRemaining(next);
      if (next === 0) onExpire?.();
    };

    if (deadline) {
      const timer = window.setInterval(update, 1000);
      return () => window.clearInterval(timer);
    }

    const timer = window.setInterval(() => {
      setRemaining((current) => {
        const next = Math.max(0, current - 1);
        if (next === 0) onExpire?.();
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [deadline, onExpire]);

  return (
    <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-semibold ${
      remaining <= 300 ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"
    }`}>
      <Clock3 size={16}/>
      <span aria-live="off">{formatTime(remaining)}</span>
    </div>
  );
};

export default ExamTimer;
