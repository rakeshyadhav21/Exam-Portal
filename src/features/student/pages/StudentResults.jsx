import { useParams } from "react-router-dom";
import { Award, CheckCircle2, XCircle } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import StatCard from "../../../components/shared/StatCard";
import Badge from "../../../components/common/Badge";

const StudentResults = ({ result }) => {
  const { resultId } = useParams();
  const data = result || { examTitle: "Computer Science Fundamentals", score: 78, total: 100, percentage: 78, outcome: "Pass", releasedAt: "Dec 08, 2026", sections: [{ name: "MCQ", score: 42, total: 50 }, { name: "Coding", score: 36, total: 50 }] };

  return (
    <StudentPageShell title="Exam results" subtitle={`Result ${resultId ? `· ${resultId}` : ""}`}>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Published result</p><h2 className="mt-2 text-xl font-bold text-slate-900">{data.examTitle}</h2><p className="mt-1 text-sm text-slate-500">Released on {data.releasedAt}</p></div>
          <Badge variant={data.outcome === "Pass" ? "success" : "danger"}>{data.outcome}</Badge>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <StatCard title="Total score" value={`${data.score}/${data.total}`} icon={Award}/>
          <StatCard title="Percentage" value={`${data.percentage}%`} icon={CheckCircle2} iconClassName="bg-emerald-50 text-emerald-600"/>
          <StatCard title="Outcome" value={data.outcome} icon={data.outcome === "Pass" ? CheckCircle2 : XCircle} iconClassName="bg-violet-50 text-violet-600"/>
        </div>
      </div>
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold text-slate-900">Section-wise performance</h3>
        <div className="mt-4 space-y-5">
          {data.sections?.map((section) => (
            <div key={section.name}>
              <div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-700">{section.name}</span><span className="text-slate-500">{section.score}/{section.total}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${section.total ? (section.score / section.total) * 100 : 0}%` }}/></div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs leading-5 text-slate-500">Question-wise answers, correct options and coding test details should only be displayed when permitted by the exam's result visibility policy.</p>
      </section>
    </StudentPageShell>
  );
};

export default StudentResults;
