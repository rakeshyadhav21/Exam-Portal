import { useState } from "react";
import { Radio, RefreshCw } from "lucide-react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import CandidateTable from "../components/CandidateTable";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const demo = [
  { id: "u-1", name: "Aarav Sharma", candidateId: "CA-2026-001", email: "aarav@example.com", status: "In Progress" },
  { id: "u-2", name: "Diya Reddy", candidateId: "CA-2026-002", email: "diya@example.com", status: "In Progress" },
  { id: "u-3", name: "Kabir Rao", candidateId: "CA-2026-003", email: "kabir@example.com", status: "Completed" },
];

const LiveMonitoring = ({ candidates = demo, lastUpdated = "Just now", onRefresh }) => {
  const [selected, setSelected] = useState([]);

  return <ExaminerPageShell title="Live monitoring" subtitle="Monitor candidate progress and attempt events." actions={<Button variant="outline" onClick={onRefresh}><RefreshCw size={15}/> Refresh</Button>}>
    <div className="mb-5 grid gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Active candidates</p><p className="mt-2 text-2xl font-bold text-slate-900">{candidates.filter((c) => c.status === "In Progress").length}</p></div>
      <div className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Completed</p><p className="mt-2 text-2xl font-bold text-slate-900">{candidates.filter((c) => c.status === "Completed").length}</p></div>
      <div className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Last updated</p><p className="mt-2 text-lg font-semibold text-slate-900">{lastUpdated}</p></div>
    </div>
    <div className="mb-4 flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800"><Radio size={17}/> Live event updates require the authenticated real-time service connection.</div>
    <CandidateTable candidates={candidates} selectedIds={selected} onSelectionChange={setSelected} selectable={false}/>
    <p className="mt-4 text-xs leading-5 text-slate-500">Activity indicators are intended for authorized review. A focus or visibility event is not, by itself, proof of misconduct. Monitoring scope and retention must be disclosed to candidates.</p>
  </ExaminerPageShell>;
};

export default LiveMonitoring;
