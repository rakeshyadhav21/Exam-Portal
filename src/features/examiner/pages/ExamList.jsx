import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import DataTable from "../../../components/shared/DataTable";
import SearchBar from "../../../components/shared/SearchBar";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const demo = [
  { id: "EX-101", title: "Campus Coding Assessment — Round 1", status: "Published", candidates: 80, date: "Dec 12, 2026", duration: "90 min" },
  { id: "EX-102", title: "DBMS Weekly Test", status: "Draft", candidates: 35, date: "Dec 15, 2026", duration: "45 min" },
  { id: "EX-103", title: "Java Fundamentals", status: "Archived", candidates: 60, date: "Dec 02, 2026", duration: "60 min" },
];

const ExamList = ({ exams = demo }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => exams.filter((exam) => exam.title.toLowerCase().includes(search.toLowerCase())), [exams, search]);
  const columns = [
    { key: "title", header: "Exam", render: (row) => <span className="font-medium text-slate-800">{row.title}</span> },
    { key: "status", header: "Status", render: (row) => <Badge variant={row.status === "Published" ? "success" : row.status === "Draft" ? "warning" : "default"}>{row.status}</Badge> },
    { key: "candidates", header: "Candidates" }, { key: "date", header: "Schedule" }, { key: "duration", header: "Duration" },
    { key: "action", header: "Action", render: (row) => <button onClick={() => navigate(`/examiner/exams/${row.id}/preview`)} className="font-semibold text-blue-600">Manage</button> },
  ];

  return <ExaminerPageShell title="My exams" subtitle="Create, configure and manage your assessments." actions={<Button onClick={() => navigate("/examiner/exams/create")}>Create exam</Button>}>
    <div className="mb-5 max-w-sm"><SearchBar value={search} onChange={setSearch} placeholder="Search exams..."/></div>
    <DataTable columns={columns} data={filtered} getRowKey={(row) => row.id}/>
  </ExaminerPageShell>;
};

export default ExamList;
