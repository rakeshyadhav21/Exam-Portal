import { useState } from "react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const demo = [
  { id: "SUB-501", candidate: "Aarav Sharma", question: "Explain database normalization.", answer: "Normalization organizes relational tables to reduce redundancy...", maxMarks: 10 },
  { id: "SUB-502", candidate: "Diya Reddy", question: "Describe process scheduling.", answer: "Process scheduling selects a process from the ready queue...", maxMarks: 10 },
];

const ManualGrading = ({ submissions = demo, onGrade }) => {
  const [activeId, setActiveId] = useState(submissions[0]?.id);
  const [marks, setMarks] = useState("");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const active = submissions.find((item) => item.id === activeId);

  const submitGrade = async () => {
    const awarded = Number(marks);
    const maximum = Number(active?.maxMarks ?? 10);
    if (marks === "" || !Number.isFinite(awarded) || awarded < 0 || awarded > maximum) {
      setMessage(`Enter a mark between 0 and ${maximum}.`);
      return;
    }
    if (typeof onGrade !== "function") {
      setMessage("Grading is not connected. No mark was saved.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      await onGrade({ submissionId: activeId, marks: awarded, feedback });
      setMessage("Grade saved successfully.");
    } catch (error) {
      setMessage(error.message || "Unable to save this grade.");
    } finally {
      setBusy(false);
    }
  };

  return <ExaminerPageShell title="Manual grading" subtitle="Review descriptive responses using the configured rubric.">
    <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="font-semibold text-slate-900">Pending responses</h2><div className="mt-3 space-y-2">{submissions.map((item) => <button type="button" key={item.id} onClick={() => { setActiveId(item.id); setMarks(""); setFeedback(""); setMessage(""); }} className={`w-full rounded-lg border p-3 text-left ${activeId === item.id ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:bg-slate-50"}`}><p className="text-sm font-medium text-slate-800">{item.candidate}</p><p className="mt-1 text-xs text-slate-500">{item.id}</p></button>)}</div></aside>
      {active ? <section className="rounded-xl border border-slate-200 bg-white p-6"><Badge variant="warning">Awaiting grade</Badge><h2 className="mt-4 text-lg font-semibold text-slate-900">{active.question}</h2><p className="mt-1 text-sm text-slate-500">Candidate: {active.candidate}</p><div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm leading-7 text-slate-700">{active.answer}</div><div className="mt-6 grid gap-4 sm:grid-cols-[150px_1fr]"><label className="text-sm font-medium text-slate-700">Marks awarded<input type="number" min="0" max={active.maxMarks ?? 10} value={marks} onChange={(e) => setMarks(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5"/></label><label className="text-sm font-medium text-slate-700">Feedback<textarea rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm"/></label></div>{message && <p role="status" className="mt-3 text-sm text-blue-700">{message}</p>}<div className="mt-5 flex justify-end"><Button onClick={submitGrade} loading={busy} disabled={busy}>Save grade</Button></div><p className="mt-4 text-xs text-slate-500">The backend should record grader identity, timestamp, rubric and an audit event for each grading decision.</p></section> : <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">No response selected.</div>}
    </div>
  </ExaminerPageShell>;
};

export default ManualGrading;
