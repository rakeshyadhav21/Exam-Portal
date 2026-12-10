import { useParams } from "react-router-dom";
import { Users, CheckCircle2, Target, Clock3 } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import StatCard from "../../../components/shared/StatCard";

const ExaminerAnalytics = ({ analytics }) => {
  const { examId } = useParams();
  const data = analytics || { attendance: 92, average: 68, highest: 98, lowest: 24, completion: 86, questionAccuracy: [{ name: "Arrays", accuracy: 78 }, { name: "DBMS", accuracy: 64 }, { name: "Operating Systems", accuracy: 52 }, { name: "Coding", accuracy: 71 }] };

  return <ExaminerPageShell title="Exam analytics" subtitle={`Candidate performance insights ${examId ? `· ${examId}` : ""}`}>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Attendance" value={`${data.attendance}%`} icon={Users}/>
      <StatCard title="Average score" value={`${data.average}%`} icon={Target} iconClassName="bg-violet-50 text-violet-600"/>
      <StatCard title="Completion rate" value={`${data.completion}%`} icon={CheckCircle2} iconClassName="bg-emerald-50 text-emerald-600"/>
      <StatCard title="Highest score" value={`${data.highest}%`} icon={Clock3} iconClassName="bg-amber-50 text-amber-600"/>
    </div>
    <div className="mt-6 grid gap-5 lg:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-semibold text-slate-900">Score summary</h2><div className="mt-6 grid grid-cols-2 gap-4"><div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Highest</p><p className="mt-1 text-2xl font-bold text-slate-900">{data.highest}%</p></div><div className="rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-500">Lowest</p><p className="mt-1 text-2xl font-bold text-slate-900">{data.lowest}%</p></div></div><p className="mt-5 text-xs text-slate-500">Use server-calculated aggregates for official reporting.</p></section>
      <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-semibold text-slate-900">Question topic accuracy</h2><div className="mt-5 space-y-4">{data.questionAccuracy.map((item) => <div key={item.name}><div className="mb-1.5 flex justify-between text-sm"><span className="text-slate-700">{item.name}</span><span className="text-slate-500">{item.accuracy}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${item.accuracy}%` }}/></div></div>)}</div></section>
    </div>
  </ExaminerPageShell>;
};

export default ExaminerAnalytics;
