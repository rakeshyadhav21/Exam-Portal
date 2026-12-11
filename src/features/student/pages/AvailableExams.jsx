import { useEffect, useMemo, useState } from "react";\nimport { useNavigate } from "react-router-dom";
import { Search, RefreshCw } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import ExamCard from "../components/ExamCard";
import SearchBar from "../../../components/shared/SearchBar";
import EmptyState from "../../../components/common/EmptyState";
import Button from "../../../components/common/Button";
import { examService } from "../../../services/examService";

const unwrapList = (payload) => {
  const value = payload?.data ?? payload?.result ?? payload;
  if (Array.isArray(value)) return value;
  return value?.exams ?? value?.items ?? value?.results ?? [];
};

const normalizeExam = (exam) => ({
  ...exam,
  id: exam.id ?? exam._id,
  title: exam.title ?? "Untitled assessment",
  category: exam.category ?? exam.type ?? "Assessment",
  description: exam.description ?? "",
  status: exam.status ?? "Available",
  duration: exam.duration ?? exam.durationMinutes ?? 0,
  questions: exam.questionCount ?? exam.questions?.length ?? 0,
  marks: exam.totalMarks ?? exam.marks ?? 0,
  date: exam.startAt ?? exam.scheduledAt ?? exam.date ?? "",
});

const AvailableExams = ({ exams: suppliedExams, onExamAction }) => {\n  const navigate = useNavigate();
  const [remoteExams, setRemoteExams] = useState([]);
  const [loading, setLoading] = useState(!Array.isArray(suppliedExams));
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const loadExams = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await examService.list();
      setRemoteExams(unwrapList(response).map(normalizeExam));
    } catch (err) {
      setError(err.message || "Unable to load assigned exams.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!Array.isArray(suppliedExams)) loadExams();
  }, [suppliedExams]);

  const exams = Array.isArray(suppliedExams) ? suppliedExams : remoteExams;
  const filtered = useMemo(() => exams.filter((exam) => {
    const matchesSearch = `${exam.title ?? ""} ${exam.category ?? ""}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || String(exam.status).toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  }), [exams, search, filter]);

  return (
    <StudentPageShell title="Available exams" subtitle="Find and take assessments assigned to you.">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search exams..." className="sm:max-w-sm"/>
        <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500">
          <option>All</option><option>Available</option><option>Upcoming</option><option>In Progress</option><option>Completed</option>
        </select>
        <Button variant="outline" onClick={loadExams} disabled={loading}><RefreshCw size={15}/> Refresh</Button>
      </div>
      {loading ? <p role="status" className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading exams…</p>
        : error ? <div className="rounded-xl border border-red-200 bg-red-50 p-5"><p role="alert" className="text-sm text-red-700">{error}</p><Button className="mt-3" size="sm" onClick={loadExams}>Try again</Button></div>
        : filtered.length ? <div className="grid gap-4 xl:grid-cols-2">{filtered.map((exam) => <ExamCard key={exam.id} exam={exam} onAction={(item) => onExamAction ? onExamAction(item) : navigate(`/student/exams/${item.id ?? item._id}/instructions`)}/>)}</div>
        : <EmptyState icon={Search} title="No exams found" description="There are no matching assessments. Try changing your search or filter."/>}
    </StudentPageShell>
  );
};

export default AvailableExams;
