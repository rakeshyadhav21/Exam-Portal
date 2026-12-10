import { useNavigate } from "react-router-dom";
import { ClipboardCheck, Trophy, Clock3, Code2, ArrowRight } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import StatCard from "../../../components/shared/StatCard";
import ExamCard from "../components/ExamCard";
import Button from "../../../components/common/Button";

const upcomingExams = [
  { id: "ex-1", title: "Campus Coding Assessment — Round 1", category: "Coding assessment", description: "Solve programming problems in your preferred supported language.", status: "Available", duration: 90, questions: 22, date: "Dec 12, 2026", marks: 100 },
  { id: "ex-2", title: "Computer Science Fundamentals", category: "Technical assessment", description: "Test your knowledge of operating systems, databases and computer networks.", status: "Upcoming", duration: 60, questions: 40, date: "Dec 16, 2026", marks: 80 },
];

const StudentDashboard = ({ user, onNotificationClick }) => {
  const navigate = useNavigate();

  return (
    <StudentPageShell
      title={`Welcome back${user?.name ? `, ${user.name}` : ""}!`}
      subtitle="Here's an overview of your learning and assessment activity."
      user={user}
      onNotificationClick={onNotificationClick}
      actions={<Button onClick={() => navigate("/student/exams")}>Explore exams <ArrowRight size={16}/></Button>}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Available exams" value="04" change="2 new this week" icon={ClipboardCheck}/>
        <StatCard title="Completed exams" value="12" change="3 this month" icon={Trophy} iconClassName="bg-emerald-50 text-emerald-600"/>
        <StatCard title="Average score" value="78%" change="5% this month" icon={Clock3} iconClassName="bg-violet-50 text-violet-600"/>
        <StatCard title="Code submissions" value="36" change="8 this week" icon={Code2} iconClassName="bg-amber-50 text-amber-600"/>
      </div>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Your upcoming exams</h2>
            <p className="mt-1 text-sm text-slate-500">Assessments assigned to you.</p>
          </div>
          <button onClick={() => navigate("/student/exams")} className="text-sm font-semibold text-blue-600 hover:text-blue-700">View all</button>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {upcomingExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} onAction={() => navigate(`/student/exams/${exam.id}/instructions`)}/>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {[
            ["Java Fundamentals Practice", "Completed · 85%", "Today"],
            ["Arrays and Strings Challenge", "Accepted · 4/5 test cases", "Yesterday"],
            ["DBMS Assessment", "Result published · 72%", "Dec 05, 2026"],
          ].map(([name, detail, date]) => (
            <div key={name} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <div><p className="text-sm font-medium text-slate-800">{name}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div>
              <span className="text-xs text-slate-400">{date}</span>
            </div>
          ))}
        </div>
      </section>
    </StudentPageShell>
  );
};

export default StudentDashboard;
