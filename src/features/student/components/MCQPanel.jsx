const MCQPanel = ({ question, value, onChange }) => {
  if (!question) return null;

  const multiple = question.type === "multiple";
  const selected = multiple ? (Array.isArray(value) ? value : []) : value;

  const toggleOption = (optionId) => {
    if (!multiple) {
      onChange?.(optionId);
      return;
    }
    const next = selected.includes(optionId)
      ? selected.filter((item) => item !== optionId)
      : [...selected, optionId];
    onChange?.(next);
  };

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {multiple ? "Multiple answer" : "Single answer"}
        </span>
        <span className="text-xs text-slate-400">•</span>
        <span className="text-xs text-slate-500">{question.marks} marks</span>
      </div>
      <h2 className="text-lg font-semibold leading-8 text-slate-900">{question.text}</h2>
      {multiple && <p className="mt-1 text-sm text-slate-500">Select all correct options.</p>}
      <div className="mt-6 space-y-3">
        {question.options?.map((option, index) => {
          const checked = multiple ? selected.includes(option.id) : selected === option.id;
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                checked ? "border-blue-500 bg-blue-50/60" : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={`question-${question.id}`}
                checked={checked}
                onChange={() => toggleOption(option.id)}
                className="mt-0.5 h-4 w-4 accent-blue-600"
              />
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-600">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-sm leading-6 text-slate-700">{option.text}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
};

export default MCQPanel;
