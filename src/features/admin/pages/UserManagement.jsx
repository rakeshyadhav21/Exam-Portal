import { useMemo, useState } from "react";
import { Search, UserPlus, MoreHorizontal, ShieldCheck } from "lucide-react";

const initial = [
  {
    id: "USR-1048",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    role: "Student",
    org: "Northstar Institute",
    status: "Active",
  },
  {
    id: "USR-1047",
    name: "Mira Rao",
    email: "mira@example.com",
    role: "Examiner",
    org: "CVR College",
    status: "Active",
  },
  {
    id: "USR-1046",
    name: "Kabir Shah",
    email: "kabir@example.com",
    role: "Student",
    org: "Independent",
    status: "Suspended",
  },
  {
    id: "USR-1045",
    name: "Sana Iyer",
    email: "sana@example.com",
    role: "Institution Admin",
    org: "Northstar Institute",
    status: "Active",
  },
];
export default function UserManagement({
  onCreateUser = () => {},
  onUserAction = () => {},
}) {
  const [users, setUsers] = useState(initial),
    [query, setQuery] = useState(""),
    [role, setRole] = useState("All");
  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          `${u.name} ${u.email} ${u.org}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (role === "All" || u.role === role),
      ),
    [users, query, role],
  );
  const toggle = (id) =>
    setUsers((rows) =>
      rows.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" }
          : u,
      ),
    );
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage accounts, roles and access status.
          </p>
        </div>
        <button
          onClick={onCreateUser}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <UserPlus size={17} /> Add user
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-wrap gap-3 border-b border-slate-100 p-4">
          <div className="relative min-w-56 flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email or institution"
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-400"
            />
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 text-sm text-slate-700"
          >
            <option>All</option>
            <option>Student</option>
            <option>Examiner</option>
            <option>Institution Admin</option>
            <option>Platform Admin</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {["User", "Role", "Institution", "Status", "Actions"].map(
                  (x) => (
                    <th key={x} className="px-5 py-3 font-semibold">
                      {x}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{u.role}</td>
                  <td className="px-5 py-4 text-slate-600">{u.org}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${u.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => {
                        toggle(u.id);
                        onUserAction(u);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      {u.status === "Active" ? "Suspend" : "Activate"}
                    </button>{" "}
                    <button
                      onClick={() => onUserAction(u)}
                      className="ml-1 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">
              No users match your filters.
            </p>
          )}
        </div>
      </div>
      <p className="text-xs text-slate-400">
        <ShieldCheck size={13} className="mr-1 inline" /> Demo data only.
        Enforce permissions and account status on the server.
      </p>
    </div>
  );
}
