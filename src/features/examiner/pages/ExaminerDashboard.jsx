import { useNavigate } from "react-router-dom";
import { ClipboardList, Users, CheckCircle2, Clock3, Plus, ArrowRight } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import StatCard from "../../../components/shared/StatCard";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const activity = [
  ["Campus Coding Assessment — Round 1", "12 candidates started", "In Progress"],
  ["DBMS Weekly Test", "Results ready for review", "Grading"],
  ["Java Fundamentals", "Published successfully", "Published"],
];

const ExaminerDashboard = ({ user }) => {
  const navigate = useNavigate();

  return (
    <ExaminerPageShell title="Examiner dashboard" subtitle="Manage your assessments and track candidate progress." user={user} actions={<Button onClick={() => navigate("/examiner/exams/create")}><Plus size={16}/> Create exam</Button>}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total exams" value="18" icon={ClipboardList}/>
        <StatCard title="Assigned candidates" value="246" icon={Users} iconClassName="bg-violet-50 text-violet-600"/>
        <StatCard title="Completed attempts" value="192" icon={CheckCircle2} iconClassName="bg-emerald-50 text-emerald-600"/>
        <StatCard title="Pending grading" value="14" icon={Clock3} iconClassName="bg-amber-50 text-amber-600"/>
      </div>
      <section className="mt-8 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-semibold text-slate-900">Recent exam activity</h2><p className="mt-1 text-xs text-slate-500">Latest updates across your assessments.</p></div><button onClick={() => navigate("/examiner/exams")} className="text-sm font-semibold text-blue-600">View all</button></div>
        <div className="divide-y divide-slate-100">{activity.map(([name, detail, status]) => <div key={name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><div><p className="text-sm font-medium text-slate-800">{name}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div><Badge variant={status === "Published" ? "success" : status === "Grading" ? "warning" : "info"}>{status}</Badge></div>)}</div>
      </section>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <button onClick={() => navigate("/examiner/questions")} className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-blue-300"><p className="font-semibold text-slate-900">Question bank</p><p className="mt-1 text-sm text-slate-500">Create and organize reusable questions.</p><ArrowRight className="mt-4 text-blue-600" size={18}/></button>
        <button onClick={() => navigate("/examiner/analytics")} className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-blue-300"><p className="font-semibold text-slate-900">Exam analytics</p><p className="mt-1 text-sm text-slate-500">Review candidate performance and exam insights.</p><ArrowRight className="mt-4 text-blue-600" size={18}/></button>
      </div>
    </ExaminerPageShell>
  );
};

export default ExaminerDashboard;
