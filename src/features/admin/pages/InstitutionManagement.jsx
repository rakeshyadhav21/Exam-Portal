import { useState } from "react";
import { Building2, Plus, Search } from "lucide-react";
const seed = [
  [
    "INS-001",
    "CVR College of Engineering",
    "Hyderabad, Telangana",
    "2,140",
    "Active",
  ],
  ["INS-002", "Northstar Institute", "Bengaluru, Karnataka", "1,280", "Active"],
  [
    "INS-003",
    "Pioneer Technical University",
    "Pune, Maharashtra",
    "860",
    "Pending",
  ],
  ["INS-004", "Independent Candidates", "Platform-wide", "4,320", "Active"],
];
export default function InstitutionManagement({
  onAddInstitution = () => {},
  onInstitutionSelect = () => {},
}) {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(seed);
  const data = rows.filter((r) =>
    r.join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Institution management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Onboard institutions and manage their platform access.
          </p>
        </div>
        <button
          onClick={onAddInstitution}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={17} /> Add institution
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-4">
          <div className="relative max-w-md">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search institutions"
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-3 p-4 md:grid-cols-2">
          {data.map(([id, name, location, count, status]) => (
            <button
              key={id}
              onClick={() =>
                onInstitutionSelect({ id, name, location, count, status })
              }
              className="rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50/40"
            >
              <div className="flex items-start justify-between">
                <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
                  <Building2 size={19} />
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs ${status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
                >
                  {status}
                </span>
              </div>
              <h2 className="mt-3 font-semibold text-slate-900">{name}</h2>
              <p className="mt-1 text-xs text-slate-500">
                {location} · {id}
              </p>
              <p className="mt-4 text-sm font-semibold text-slate-700">
                {count}{" "}
                <span className="font-normal text-slate-400">users</span>
              </p>
            </button>
          ))}
        </div>
        {data.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">
            No institutions found.
          </p>
        )}
      </div>
    </div>
  );
}
