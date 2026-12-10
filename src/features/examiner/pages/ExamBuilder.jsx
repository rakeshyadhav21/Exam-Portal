import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ExaminerPageShell from "../components/ExaminerPageShell";
import ExamForm from "../components/ExamForm";
import SectionBuilder from "../components/SectionBuilder";
import Button from "../../../components/common/Button";

const ExamBuilder = ({ onSaveDraft, onPublish }) => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ title: "", description: "", duration: "60", totalMarks: "100", passMarks: "40", attemptLimit: "1", mode: "standard", resultRelease: "manual", autoSubmit: true });
  const [sections, setSections] = useState([]);
  const [message, setMessage] = useState("");

  const save = async (publish = false) => {
    if (!values.title.trim()) { setMessage("Enter an exam title before saving."); return; }
    const payload = { ...values, sections };
    if (publish) await onPublish?.(payload);
    else await onSaveDraft?.(payload);
    setMessage(publish ? "Publish request submitted." : "Draft save request submitted.");
  };

  return <ExaminerPageShell title="Exam builder" subtitle="Configure assessment details, sections and exam policies.">
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="mb-5 font-semibold text-slate-900">Basic configuration</h2><ExamForm values={values} onChange={setValues}/></section>
      <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="mb-2 font-semibold text-slate-900">Exam sections</h2><p className="mb-5 text-sm text-slate-500">Organize questions into sections and configure their duration and marks.</p><SectionBuilder sections={sections} onChange={setSections}/></section>
      {message && <p role="status" className="text-sm text-blue-700">{message}</p>}
      <div className="flex flex-wrap justify-between gap-3"><Button variant="outline" onClick={() => navigate("/examiner/exams")}>Cancel</Button><div className="flex gap-2"><Button variant="secondary" onClick={() => save(false)}>Save draft</Button><Button onClick={() => save(true)}>Publish exam</Button></div></div>
    </div>
  </ExaminerPageShell>;
};

export default ExamBuilder;
