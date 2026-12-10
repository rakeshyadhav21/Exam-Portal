import { useState } from "react";
import { Users, Plus, Search } from "lucide-react";
const initial = [
  {
    name: "2026 CSE - Section A",
    institution: "CVR College",
    members: 68,
    exams: 4,
  },
  {
    name: "Graduate Hiring Cohort",
    institution: "Northstar Institute",
    members: 124,
    exams: 2,
  },
  {
    name: "Python Practice Batch",
    institution: "Independent",
    members: 42,
    exams: 0,
  },
];
export default function GroupManagement({ onCreateGroup = () => {} }) {
  const [groups, setGroups] = useState(initial),
    [q, setQ] = useState("");
  const [name, setName] = useState("");
  const filtered = groups.filter((g) =>
    (g.name + " " + g.institution).toLowerCase().includes(q.toLowerCase()),
  );
  const add = () => {
    if (!name.trim()) return;
    setGroups((g) => [
      { name: name.trim(), institution: "Unassigned", members: 0, exams: 0 },
      ...g,
    ]);
    setName("");
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Group management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Organize candidates into cohorts, classes and exam groups.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="font-semibold text-slate-800">Create a group</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. 2026 CSE - Section B"
            className="min-w-56 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
          <button
            onClick={() => {
              add();
              onCreateGroup(name);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            <Plus size={16} /> Create group
          </button>
        </div>
      </div>
      <div className="relative max-w-md">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search groups"
          className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((g) => (
          <div
            key={g.name}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <span className="inline-flex rounded-xl bg-indigo-50 p-2 text-indigo-600">
              <Users size={19} />
            </span>
            <h2 className="mt-3 font-semibold text-slate-900">{g.name}</h2>
            <p className="mt-1 text-xs text-slate-500">{g.institution}</p>
            <div className="mt-5 flex gap-6">
              <div>
                <p className="text-xl font-bold text-slate-800">{g.members}</p>
                <p className="text-xs text-slate-500">Members</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-800">{g.exams}</p>
                <p className="text-xs text-slate-500">Assigned exams</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
