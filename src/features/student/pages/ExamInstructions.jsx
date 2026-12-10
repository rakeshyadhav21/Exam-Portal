import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import Button from "../../../components/common/Button";

const ExamInstructions = ({ exam, onStartExam }) => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const [confirmed, setConfirmed] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");

  const details = exam || {
    title: "Campus Coding Assessment — Round 1",
    duration: 90,
    questions: 22,
    marks: 100,
    languages: ["C", "C++", "Java", "Python", "JavaScript"],
  };

  const start = async () => {
    if (typeof onStartExam !== "function") {
      setError("Starting an exam is not connected. No attempt has been created.");
      return;
    }
    setStarting(true);
    setError("");
    try {
      const attempt = await onStartExam(examId);
      if (!attempt?.id && !attempt?._id) {
        throw new Error("The server did not return an attempt identifier.");
      }
      navigate(`/student/attempts/${attempt.id ?? attempt._id}`);
    } catch (err) {
      setError(err.message || "Unable to start the exam. Please try again.");
    } finally {
      setStarting(false);
    }
  };

  return (
    <StudentPageShell title="Exam instructions" subtitle="Review the assessment details before starting.">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Assessment details</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">{details.title}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              [Clock3, `${details.duration} minutes`, "Duration"],
              [CheckCircle2, `${details.questions} questions`, "Questions"],
              [ShieldCheck, `${details.marks} marks`, "Total marks"],
            ].map(([Icon, value, label]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4">
                <Icon className="text-blue-600" size={20}/>
                <p className="mt-3 font-semibold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="font-semibold text-slate-900">Important instructions</h3>
            <ul className="mt-3 space-y-3">
              {[
                "The exam timer begins when the server creates your attempt.",
                "Your answers and code drafts are saved automatically when the service confirms the save.",
                "The exam is submitted automatically when the server deadline is reached.",
                "Do not refresh repeatedly or close the browser during the assessment.",
                "Use a stable internet connection and a desktop or laptop for coding questions.",
              ].map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600"/>{item}</li>)}
            </ul>
          </div>
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex gap-2"><AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={18}/><p className="text-sm leading-6 text-amber-800">Exam activity may be recorded according to the monitoring policy disclosed by your institution. Review the policy before proceeding.</p></div>
          </div>
          <div className="mt-6 flex items-start gap-3">
            <input id="confirm-instructions" type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-1 h-4 w-4 accent-blue-600"/>
            <label htmlFor="confirm-instructions" className="text-sm leading-6 text-slate-600">I have read and understood the instructions and am ready to begin this assessment.</label>
          </div>
          {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
          <div className="mt-6 flex flex-wrap justify-between gap-3">
            <Button variant="outline" onClick={() => navigate("/student/exams")}>Back to exams</Button>
            <Button disabled={!confirmed || starting} loading={starting} onClick={start}>Start exam</Button>
          </div>
        </div>
      </div>
    </StudentPageShell>
  );
};

export default ExamInstructions;
