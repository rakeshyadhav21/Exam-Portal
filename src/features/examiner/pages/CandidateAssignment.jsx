import { useState } from "react";
import ExaminerPageShell from "../components/ExaminerPageShell";
import CandidateTable from "../components/CandidateTable";
import SearchBar from "../../../components/shared/SearchBar";
import Button from "../../../components/common/Button";

const demo = [
  { id: "u-1", name: "Aarav Sharma", candidateId: "CA-2026-001", email: "aarav@example.com", status: "Assigned" },
  { id: "u-2", name: "Diya Reddy", candidateId: "CA-2026-002", email: "diya@example.com", status: "In Progress" },
  { id: "u-3", name: "Kabir Rao", candidateId: "CA-2026-003", email: "kabir@example.com", status: "Completed" },
];

const CandidateAssignment = ({ candidates = demo, onAssign }) => {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const filtered = candidates.filter((candidate) => `${candidate.name} ${candidate.candidateId} ${candidate.email}`.toLowerCase().includes(search.toLowerCase()));

  return <ExaminerPageShell title="Candidate assignment" subtitle="Select candidates who should receive this assessment." actions={<Button disabled={!selected.length} onClick={() => onAssign?.(selected)}>Assign {selected.length || ""} candidates</Button>}>
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="max-w-sm flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search candidates..."/></div><p className="text-sm text-slate-500">{selected.length} selected</p></div>
    <CandidateTable candidates={filtered} selectedIds={selected} onSelectionChange={setSelected}/>
  </ExaminerPageShell>;
};

export default CandidateAssignment;
