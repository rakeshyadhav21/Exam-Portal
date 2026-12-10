import { useCallback, useEffect, useState } from "react";
export function useFullscreen(targetRef) {
  const [isFullscreen, setIsFullscreen] = useState(() => typeof document !== "undefined" && Boolean(document.fullscreenElement));
  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  const enterFullscreen = useCallback(async () => {
    const target = targetRef?.current || document.documentElement;
    if (!document.fullscreenElement && target?.requestFullscreen) await target.requestFullscreen();
  }, [targetRef]);
  const exitFullscreen = useCallback(async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
  }, []);
  const toggleFullscreen = useCallback(async () => {
    if (document.fullscreenElement) await exitFullscreen();
    else await enterFullscreen();
  }, [enterFullscreen, exitFullscreen]);
  return { isFullscreen, enterFullscreen, exitFullscreen, toggleFullscreen };
}
export default useFullscreen;
