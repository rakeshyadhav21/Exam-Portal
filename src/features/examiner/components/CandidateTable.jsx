import Badge from "../../../components/common/Badge";

const CandidateTable = ({ candidates = [], selectedIds = [], onSelectionChange, selectable = true }) => {
  const toggle = (id) => {
    if (!onSelectionChange) return;
    onSelectionChange(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id]);
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>
          {selectable && <th className="px-4 py-3"><span className="sr-only">Select</span></th>}
          <th className="px-4 py-3">Candidate</th><th className="px-4 py-3">Candidate ID</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Status</th>
        </tr></thead>
        <tbody className="divide-y divide-slate-100">
          {candidates.map((candidate) => (
            <tr key={candidate.id} className="hover:bg-slate-50">
              {selectable && <td className="px-4 py-3"><input type="checkbox" checked={selectedIds.includes(candidate.id)} onChange={() => toggle(candidate.id)} aria-label={`Select ${candidate.name}`} className="h-4 w-4 accent-blue-600"/></td>}
              <td className="px-4 py-3 font-medium text-slate-800">{candidate.name}</td><td className="px-4 py-3 text-slate-500">{candidate.candidateId}</td><td className="px-4 py-3 text-slate-500">{candidate.email}</td>
              <td className="px-4 py-3"><Badge variant={candidate.status === "Completed" ? "success" : candidate.status === "In Progress" ? "warning" : "default"}>{candidate.status}</Badge></td>
            </tr>
          ))}
          {candidates.length === 0 && <tr><td colSpan={selectable ? 5 : 4} className="px-4 py-10 text-center text-slate-500">No candidates found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateTable;
