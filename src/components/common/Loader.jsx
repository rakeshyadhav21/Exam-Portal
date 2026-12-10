const Loader = ({ label = "Loading...", fullScreen = false, size = "md" }) => {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={`flex items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "py-8"
      }`}
      role="status"
      aria-live="polite"
    >
      <span
        className={`animate-spin rounded-full border-blue-600 border-r-transparent ${sizes[size] ?? sizes.md}`}
      />
      <span className="text-sm text-slate-600">{label}</span>
    </div>
  );
};

export default Loader;
