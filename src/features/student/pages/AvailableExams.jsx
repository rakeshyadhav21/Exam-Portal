import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import ExamCard from "../components/ExamCard";
import SearchBar from "../../../components/shared/SearchBar";
import EmptyState from "../../../components/common/EmptyState";

const sampleExams = [
  { id: "ex-1", title: "Campus Coding Assessment — Round 1", category: "Coding", description: "Programming assessment covering problem solving and algorithms.", status: "Available", duration: 90, questions: 22, date: "Dec 12, 2026", marks: 100 },
  { id: "ex-2", title: "Computer Science Fundamentals", category: "Technical", description: "Operating systems, DBMS, computer networks and OOP concepts.", status: "Upcoming", duration: 60, questions: 40, date: "Dec 16, 2026", marks: 80 },
  { id: "ex-3", title: "Aptitude and Reasoning", category: "Aptitude", description: "Quantitative aptitude, logical reasoning and verbal ability.", status: "Available", duration: 45, questions: 30, date: "Dec 18, 2026", marks: 60 },
];

const AvailableExams = ({ exams = sampleExams, onExamAction }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => exams.filter((exam) => {
    const matchesSearch = `${exam.title} ${exam.category}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || exam.status === filter;
    return matchesSearch && matchesFilter;
  }), [exams, search, filter]);

  return (
    <StudentPageShell title="Available exams" subtitle="Find and take assessments assigned to you.">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search exams..." className="sm:max-w-sm"/>
        <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500">
          <option>All</option><option>Available</option><option>Upcoming</option><option>In Progress</option><option>Completed</option>
        </select>
      </div>
      {filtered.length ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((exam) => <ExamCard key={exam.id} exam={exam} onAction={(item) => onExamAction?.(item)}/>)}
        </div>
      ) : (
        <EmptyState icon={Search} title="No exams found" description="Try changing your search term or filter."/>
      )}
    </StudentPageShell>
  );
};

export default AvailableExams;
