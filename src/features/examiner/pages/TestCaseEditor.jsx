import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import Button from "../../../components/common/Button";
import Badge from "../../../components/common/Badge";

const TestCaseEditor = ({ testCases = [], onSave }) => {
  const [cases, setCases] = useState(testCases);
  const [draft, setDraft] = useState({ input: "", expectedOutput: "", weight: "1", visibility: "public" });
  const add = () => {
    if (!draft.input.trim() || !draft.expectedOutput.trim()) return;
    setCases((current) => [...current, { ...draft, id: `tc-${Date.now()}` }]);
    setDraft({ input: "", expectedOutput: "", weight: "1", visibility: "public" });
  };

  return <ExaminerPageShell title="Test case editor" subtitle="Configure sample and hidden evaluation cases.">
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Add test case</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Input<textarea rows={5} value={draft.input} onChange={(e) => setDraft({ ...draft, input: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 font-mono text-sm"/></label>
          <label className="text-sm font-medium text-slate-700">Expected output<textarea rows={5} value={draft.expectedOutput} onChange={(e) => setDraft({ ...draft, expectedOutput: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 font-mono text-sm"/></label>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <label className="text-sm text-slate-700">Weight<input type="number" min="0" value={draft.weight} onChange={(e) => setDraft({ ...draft, weight: e.target.value })} className="mt-1 block w-24 rounded-lg border border-slate-300 px-3 py-2"/></label>
          <label className="text-sm text-slate-700">Visibility<select value={draft.visibility} onChange={(e) => setDraft({ ...draft, visibility: e.target.value })} className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-2"><option value="public">Sample / public</option><option value="hidden">Hidden</option></select></label>
          <Button onClick={add}><Plus size={16}/> Add test case</Button>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Configured test cases ({cases.length})</h2>
        <div className="mt-4 space-y-3">{cases.map((item, index) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"><div><p className="text-sm font-medium text-slate-800">Test case {index + 1} · Weight {item.weight}</p><p className="mt-1 text-xs text-slate-500">Input/output configured</p></div><div className="flex items-center gap-3"><Badge variant={item.visibility === "hidden" ? "warning" : "success"}>{item.visibility}</Badge><button onClick={() => setCases((current) => current.filter((test) => test.id !== item.id))} className="text-slate-400 hover:text-red-600" aria-label="Delete test case"><Trash2 size={16}/></button></div></div>)}</div>
        <p className="mt-4 text-xs leading-5 text-amber-700">Hidden test data must remain server-side and must never be included in candidate-facing API responses.</p>
        <div className="mt-5 flex justify-end"><Button onClick={() => onSave?.(cases)}>Save test cases</Button></div>
      </div>
    </div>
  </ExaminerPageShell>;
};

export default TestCaseEditor;
