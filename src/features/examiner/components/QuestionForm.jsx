import Input from "../../../components/common/Input";

const QuestionForm = ({ values = {}, onChange }) => {
  const update = (name, value) => onChange?.({ ...values, [name]: value });

  return (
    <div className="space-y-4">
      <Input label="Question title" name="title" value={values.title ?? ""} onChange={(e) => update("title", e.target.value)} placeholder="Enter a short title" required />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Question statement</label>
        <textarea rows={5} value={values.statement ?? ""} onChange={(e) => update("statement", e.target.value)} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Write the question..." />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium text-slate-700">Question type
          <select value={values.type || "single"} onChange={(e) => update("type", e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
            <option value="single">Single-answer MCQ</option><option value="multiple">Multiple-answer MCQ</option><option value="coding">Coding problem</option><option value="descriptive">Descriptive</option>
          </select>
        </label>
        <Input label="Marks" type="number" min="0" value={values.marks ?? "1"} onChange={(e) => update("marks", e.target.value)} />
        <label className="text-sm font-medium text-slate-700">Difficulty
          <select value={values.difficulty || "medium"} onChange={(e) => update("difficulty", e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
            <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
          </select>
        </label>
      </div>
      <Input label="Topics / tags (comma separated)" value={values.tags || ""} onChange={(e) => update("tags", e.target.value)} placeholder="arrays, algorithms, java" />
    </div>
  );
};

export default QuestionForm;
