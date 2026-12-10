import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ExaminerPageShell from "../components/ExaminerPageShell";
import SearchBar from "../../../components/shared/SearchBar";
import DataTable from "../../../components/shared/DataTable";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const demo = [
  { id: "Q-101", title: "Two Sum", type: "Coding", difficulty: "Easy", topic: "Arrays", status: "Published", statement: "Given an array of integers and a target, return the indices of two numbers that add up to the target." },
  { id: "Q-102", title: "Database Normalization", type: "MCQ", difficulty: "Medium", topic: "DBMS", status: "Published", statement: "Explain the purpose of database normalization." },
  { id: "Q-103", title: "Process Scheduling", type: "MCQ", difficulty: "Hard", topic: "Operating Systems", status: "Draft", statement: "Describe process scheduling algorithms." },
];

const QuestionBank = ({ questions = demo }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => questions.filter((q) => `${q.title} ${q.topic}`.toLowerCase().includes(search.toLowerCase())), [questions, search]);
  const columns = [
    { key: "title", header: "Question", render: (row) => <span className="font-medium text-slate-800">{row.title}</span> },
    { key: "type", header: "Type" }, { key: "topic", header: "Topic" },
    { key: "difficulty", header: "Difficulty", render: (row) => <Badge variant={row.difficulty === "Easy" ? "success" : row.difficulty === "Hard" ? "danger" : "warning"}>{row.difficulty}</Badge> },
    { key: "status", header: "Status" },
    { key: "action", header: "Action", render: (row) => <button onClick={() => navigate(`/examiner/questions/${row.id}/edit`, { state: { question: row } })} className="font-semibold text-blue-600">Edit</button> },
  ];

  return <ExaminerPageShell title="Question bank" subtitle="Manage reusable MCQ and coding questions." actions={<Button onClick={() => navigate("/examiner/questions/create")}>Create question</Button>}>
    <div className="mb-5 max-w-sm"><SearchBar value={search} onChange={setSearch} placeholder="Search questions or topics..."/></div>
    <DataTable columns={columns} data={filtered} getRowKey={(row) => row.id}/>
  </ExaminerPageShell>;
};

export default QuestionBank;
