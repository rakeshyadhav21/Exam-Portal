import { useCallback, useEffect, useRef, useState } from "react";

/** Debounced best-effort save. Backend versioning/idempotency must prevent stale writes. */
export function useAutosave({ value, onSave, delay = 700, enabled = true, onError } = {}) {
  const [status, setStatus] = useState("idle");
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const [error, setError] = useState(null);
  const valueRef = useRef(value);
  const saveRef = useRef(onSave);
  const errorRef = useRef(onError);
  const sequenceRef = useRef(0);

  useEffect(() => { valueRef.current = value; }, [value]);
  useEffect(() => { saveRef.current = onSave; }, [onSave]);
  useEffect(() => { errorRef.current = onError; }, [onError]);

  const saveNow = useCallback(async (override) => {
    if (!enabled || typeof saveRef.current !== "function") return;
    const id = ++sequenceRef.current;
    setStatus("saving");
    setError(null);
    try {
      await saveRef.current(override === undefined ? valueRef.current : override);
      if (id === sequenceRef.current) {
        setStatus("saved");
        setLastSavedAt(new Date());
      }
    } catch (err) {
      if (id === sequenceRef.current) {
        setStatus("error");
        setError(err);
        errorRef.current?.(err);
      }
      throw err;
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || typeof saveRef.current !== "function") return undefined;
    const id = window.setTimeout(() => { saveNow().catch(() => {}); }, delay);
    return () => window.clearTimeout(id);
  }, [value, delay, enabled, saveNow]);

  return { saveNow, status, lastSavedAt, error };
}
export default useAutosave;
