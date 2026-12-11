import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import DataTable from "../../../components/shared/DataTable";
import SearchBar from "../../../components/shared/SearchBar";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";
import { examService } from "../../../services/examService";

const unwrapList = (payload) => {
  const value = payload?.data ?? payload?.result ?? payload;
  if (Array.isArray(value)) return value;
  return value?.exams ?? value?.items ?? value?.results ?? [];
};

const ExamList = ({ exams: suppliedExams }) => {
  const navigate = useNavigate();
  const [remoteExams, setRemoteExams] = useState([]);
  const [loading, setLoading] = useState(!Array.isArray(suppliedExams));
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadExams = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await examService.list();
      setRemoteExams(unwrapList(response).map((exam) => ({
        ...exam,
        id: exam.id ?? exam._id,
        title: exam.title ?? "Untitled assessment",
        status: exam.status ?? "Draft",
        candidates: exam.candidateCount ?? exam.candidates?.length ?? 0,
        date: exam.startAt ?? exam.scheduledAt ?? "Not scheduled",
        duration: exam.duration ? `${exam.duration} min` : "—",
      })));
    } catch (err) {
      setError(err.message || "Unable to load exams.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!Array.isArray(suppliedExams)) loadExams();
  }, [suppliedExams]);

  const exams = Array.isArray(suppliedExams) ? suppliedExams : remoteExams;
  const filtered = useMemo(() => exams.filter((exam) => (exam.title ?? "").toLowerCase().includes(search.toLowerCase())), [exams, search]);
  const columns = [
    { key: "title", header: "Exam", render: (row) => <span className="font-medium text-slate-800">{row.title}</span> },
    { key: "status", header: "Status", render: (row) => <Badge variant={String(row.status).toLowerCase() === "published" ? "success" : String(row.status).toLowerCase() === "draft" ? "warning" : "default"}>{row.status}</Badge> },
    { key: "candidates", header: "Candidates" }, { key: "date", header: "Schedule" }, { key: "duration", header: "Duration" },
    { key: "action", header: "Action", render: (row) => <button onClick={() => navigate(`/examiner/exams/${row.id}/preview`)} className="font-semibold text-blue-600">Manage</button> },
  ];

  return <ExaminerPageShell title="My exams" subtitle="Create, configure and manage your assessments." actions={<Button onClick={() => navigate("/examiner/exams/create")}>Create exam</Button>}>
    <div className="mb-5 flex flex-wrap items-center gap-3"><div className="max-w-sm flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search exams..."/></div><Button variant="outline" onClick={loadExams} disabled={loading}><RefreshCw size={15}/> Refresh</Button></div>
    {loading ? <p role="status" className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading exams…</p>
      : error ? <div className="rounded-xl border border-red-200 bg-red-50 p-5"><p role="alert" className="text-sm text-red-700">{error}</p><Button className="mt-3" size="sm" onClick={loadExams}>Try again</Button></div>
      : <DataTable columns={columns} data={filtered} getRowKey={(row) => row.id}/>}
  </ExaminerPageShell>;
};

export default ExamList;
