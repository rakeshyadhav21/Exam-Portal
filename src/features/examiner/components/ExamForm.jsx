import Input from "../../../components/common/Input";

const ExamForm = ({ values, onChange, errors = {} }) => {
  const update = (name, value) => onChange?.({ ...values, [name]: value });

  return (
    <div className="space-y-5">
      <Input label="Exam title" name="title" value={values.title || ""} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Campus Coding Assessment" error={errors.title} required />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Description</label>
        <textarea value={values.description || ""} onChange={(e) => update("description", e.target.value)} rows={3} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Describe the assessment..." />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Duration (minutes)" name="duration" type="number" min="1" value={values.duration || ""} onChange={(e) => update("duration", e.target.value)} error={errors.duration} required />
        <Input label="Total marks" name="totalMarks" type="number" min="1" value={values.totalMarks || ""} onChange={(e) => update("totalMarks", e.target.value)} error={errors.totalMarks} required />
        <Input label="Pass marks" name="passMarks" type="number" min="0" value={values.passMarks || ""} onChange={(e) => update("passMarks", e.target.value)} error={errors.passMarks} />
        <Input label="Maximum attempts" name="attemptLimit" type="number" min="1" value={values.attemptLimit || "1"} onChange={(e) => update("attemptLimit", e.target.value)} />
        <Input label="Start date and time" name="startAt" type="datetime-local" value={values.startAt || ""} onChange={(e) => update("startAt", e.target.value)} />
        <Input label="End date and time" name="endAt" type="datetime-local" value={values.endAt || ""} onChange={(e) => update("endAt", e.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">Exam mode
          <select value={values.mode || "standard"} onChange={(e) => update("mode", e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
            <option value="standard">Standard</option><option value="practice">Practice</option><option value="contest">Contest</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Result release
          <select value={values.resultRelease || "manual"} onChange={(e) => update("resultRelease", e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
            <option value="manual">Manual publication</option><option value="immediate">Immediate</option><option value="scheduled">Scheduled</option>
          </select>
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["negativeMarking", "Enable negative marking"],
          ["shuffleQuestions", "Shuffle questions"],
          ["autoSubmit", "Auto-submit at deadline"],
          ["allowLateEntry", "Allow late entry"],
        ].map(([name, label]) => (
          <label key={name} className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={Boolean(values[name])} onChange={(e) => update(name, e.target.checked)} className="h-4 w-4 accent-blue-600" />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
};

export default ExamForm;
