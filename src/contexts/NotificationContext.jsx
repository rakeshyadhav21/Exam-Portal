/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children, maxNotifications = 5 }) {
  const [notifications, setNotifications] = useState([]);

  const notify = useCallback((message, type = "info", options = {}) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    const item = { id, message, type, createdAt: new Date().toISOString(), ...options };
    setNotifications(current => [item, ...current].slice(0, maxNotifications));
    return id;
  }, [maxNotifications]);

  const dismiss = useCallback((id) => {
    setNotifications(current => current.filter(item => item.id !== id));
  }, []);

  const clearAll = useCallback(() => setNotifications([]), []);

  const value = useMemo(() => ({
    notifications, notify, dismiss, clearAll,
    success: (message, options) => notify(message, "success", options),
    error: (message, options) => notify(message, "error", options),
    warning: (message, options) => notify(message, "warning", options),
    info: (message, options) => notify(message, "info", options),
  }), [notifications, notify, dismiss, clearAll]);

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  const value = useContext(NotificationContext);
  if (!value) throw new Error("useNotifications must be used inside NotificationProvider.");
  return value;
}
