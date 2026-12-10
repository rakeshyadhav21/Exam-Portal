import { useEffect, useMemo, useRef, useState } from "react";

/** Countdown derived from a server-provided deadline; the server remains authoritative. */
export function useTimer(deadline, onExpire) {
  const deadlineMs = useMemo(() => {
    if (!deadline) return null;
    const ms = deadline instanceof Date ? deadline.getTime() : new Date(deadline).getTime();
    return Number.isFinite(ms) ? ms : null;
  }, [deadline]);
  const [now, setNow] = useState(null);
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);

  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);

  useEffect(() => {
    expiredRef.current = false;
    if (deadlineMs === null) return undefined;
    const updateNow = () => setNow(Date.now());
    const initialTimer = window.setTimeout(updateNow, 0);
    const id = window.setInterval(updateNow, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(id);
    };
  }, [deadlineMs]);

  const remainingMs = deadlineMs === null || now === null ? null : Math.max(0, deadlineMs - now);
  const expired = remainingMs === 0;

  useEffect(() => {
    if (expired && !expiredRef.current) {
      expiredRef.current = true;
      onExpireRef.current?.();
    }
  }, [expired]);

  const seconds = remainingMs === null ? null : Math.ceil(remainingMs / 1000);
  return {
    remainingMs,
    totalSeconds: seconds,
    hours: seconds === null ? null : Math.floor(seconds / 3600),
    minutes: seconds === null ? null : Math.floor((seconds % 3600) / 60),
    seconds: seconds === null ? null : seconds % 60,
    isExpired: expired,
    formatted: seconds === null ? "--:--:--" :
      [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60]
        .map((part) => String(part).padStart(2, "0")).join(":"),
  };
}
export default useTimer;
