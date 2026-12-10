import { useNavigate } from "react-router-dom";
import { Code2, Database, Braces, Brain } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import Button from "../../../components/common/Button";

const tracks = [
  { title: "Data Structures & Algorithms", description: "Practice arrays, strings, linked lists, trees and graphs.", level: "Beginner to Advanced", problems: 45, icon: Code2 },
  { title: "JavaScript Fundamentals", description: "Strengthen your understanding of JavaScript and problem solving.", level: "Beginner", problems: 25, icon: Braces },
  { title: "Database & SQL", description: "Practice SQL queries, joins, aggregation and database concepts.", level: "Intermediate", problems: 20, icon: Database },
  { title: "Aptitude & Reasoning", description: "Build speed in quantitative and logical reasoning.", level: "All levels", problems: 30, icon: Brain },
];

const Practice = () => {
  const navigate = useNavigate();

  return (
    <StudentPageShell title="Practice" subtitle="Build confidence with topic-based practice tracks.">
      <div className="grid gap-4 md:grid-cols-2">
        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <article key={track.title} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon size={22}/></div>
              <h2 className="mt-4 font-semibold text-slate-900">{track.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{track.description}</p>
              <div className="mt-4 flex gap-3 text-xs text-slate-500"><span>{track.level}</span><span>·</span><span>{track.problems} problems</span></div>
              <Button className="mt-5" variant="outline" onClick={() => navigate("/student/workspace")}>Start practicing</Button>
            </article>
          );
        })}
      </div>
    </StudentPageShell>
  );
};

export default Practice;
