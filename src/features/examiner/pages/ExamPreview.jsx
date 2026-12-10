import { useNavigate, useParams } from "react-router-dom";
import { Clock3, FileQuestion, Users, CalendarDays } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const ExamPreview = ({ exam }) => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const data = exam || { title: "Campus Coding Assessment — Round 1", description: "Programming and technical assessment for candidates.", status: "Draft", duration: 90, questions: 22, candidates: 80, totalMarks: 100, startAt: "Dec 12, 2026, 10:00 AM", sections: ["CS Fundamentals", "Coding"] };

  const editExam = () => {
    navigate(`/examiner/exams/${examId || "new"}/edit`, { state: { exam: data } });
  };

  return <ExaminerPageShell title="Exam preview" subtitle={`Review assessment ${examId || ""} before publishing.`} actions={<><Button variant="outline" onClick={editExam}>Edit exam</Button><Button onClick={() => navigate("/examiner/candidates")}>Assign candidates</Button></>}>
    <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Assessment preview</p><h2 className="mt-2 text-2xl font-bold text-slate-900">{data.title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{data.description}</p></div><Badge variant={data.status === "Published" ? "success" : "warning"}>{data.status}</Badge></div>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[[Clock3, `${data.duration} min`, "Duration"], [FileQuestion, data.questions, "Questions"], [Users, data.candidates, "Candidates"], [CalendarDays, data.startAt, "Start time"]].map(([Icon, value, label]) => <div key={label} className="rounded-lg bg-slate-50 p-4"><Icon size={19} className="text-blue-600"/><p className="mt-3 font-semibold text-slate-900">{value}</p><p className="text-xs text-slate-500">{label}</p></div>)}</div>
      <div className="mt-7"><h3 className="font-semibold text-slate-900">Sections</h3><div className="mt-3 space-y-2">{data.sections?.map((section, index) => <div key={typeof section === "string" ? section : section.id ?? section.title ?? index} className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700">Section {index + 1}: {typeof section === "string" ? section : section.title}</div>)}</div></div>
      <div className="mt-7 border-t border-slate-100 pt-5"><p className="text-sm text-slate-500">Total marks: <strong className="text-slate-900">{data.totalMarks}</strong></p><p className="mt-2 text-xs leading-5 text-slate-400">This preview is based on the current draft. Publishing should validate the exam and create an immutable version snapshot on the server.</p></div>
    </div>
  </ExaminerPageShell>;
};

export default ExamPreview;
