import { useNavigate } from "react-router-dom";
import StudentPageShell from "../components/StudentPageShell";
import DataTable from "../../../components/shared/DataTable";
import Badge from "../../../components/common/Badge";

const history = [
  { id: "AT-1004", exam: "Java Fundamentals Practice", date: "Dec 08, 2026", score: "85/100", status: "Completed" },
  { id: "AT-1003", exam: "DBMS Assessment", date: "Dec 05, 2026", score: "72/100", status: "Completed" },
  { id: "AT-1002", exam: "Arrays and Strings Challenge", date: "Dec 02, 2026", score: "Pending", status: "Evaluating" },
];

const ExamHistory = ({ records = history }) => {
  const navigate = useNavigate();
  const columns = [
    { key: "exam", header: "Exam", render: (row) => <span className="font-medium text-slate-800">{row.exam}</span> },
    { key: "date", header: "Date" },
    { key: "score", header: "Score" },
    { key: "status", header: "Status", render: (row) => <Badge variant={row.status === "Completed" ? "success" : "warning"}>{row.status}</Badge> },
    { key: "action", header: "Action", render: (row) => row.status === "Completed" ? <button onClick={() => navigate(`/student/results/${row.id}`)} className="font-semibold text-blue-600 hover:text-blue-700">View result</button> : <span className="text-slate-400">In progress</span> },
  ];

  return (
    <StudentPageShell title="Exam history" subtitle="Review your past assessments and published results.">
      <DataTable columns={columns} data={records} getRowKey={(row) => row.id}/>
    </StudentPageShell>
  );
};

export default ExamHistory;
