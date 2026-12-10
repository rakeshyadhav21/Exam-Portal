import { useMemo, useState } from "react";
import { Search, Download, ShieldAlert } from "lucide-react";
const logs = [
  {
    time: "2026-12-09 09:42:18",
    actor: "admin@codearena.io",
    action: "INSTITUTION_CREATED",
    target: "INS-005",
    ip: "203.0.113.14",
    result: "Success",
  },
  {
    time: "2026-12-09 09:18:04",
    actor: "mira@cvr.edu",
    action: "EXAM_PUBLISHED",
    target: "EX-284",
    ip: "203.0.113.28",
    result: "Success",
  },
  {
    time: "2026-12-09 08:56:42",
    actor: "admin@codearena.io",
    action: "ROLE_UPDATED",
    target: "USR-1047",
    ip: "203.0.113.14",
    result: "Success",
  },
  {
    time: "2026-12-09 08:31:09",
    actor: "unknown",
    action: "LOGIN_ATTEMPT",
    target: "admin account",
    ip: "198.51.100.7",
    result: "Failed",
  },
];
export default function AuditLogs() {
  const [q, setQ] = useState("");
  const [result, setResult] = useState("All");
  const rows = useMemo(
    () =>
      logs.filter(
        (x) =>
          Object.values(x).join(" ").toLowerCase().includes(q.toLowerCase()) &&
          (result === "All" || x.result === result),
      ),
    [q, result],
  );
  const download = () => {
    const csv = [
      "time,actor,action,target,ip,result",
      ...rows.map((x) =>
        Object.values(x)
          .map((v) => `"${String(v).replaceAll('"', '""')}"`)
          .join(","),
      ),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "codearena-audit-logs.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audit logs</h1>
          <p className="mt-1 text-sm text-slate-500">
            Review security-sensitive and administrative events.
          </p>
        </div>
        <button
          onClick={download}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
        >
          <Download size={16} /> Export CSV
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
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search actor, action, target or IP"
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select
            value={result}
            onChange={(e) => setResult(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 text-sm"
          >
            <option>All</option>
            <option>Success</option>
            <option>Failed</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {[
                  "Timestamp",
                  "Actor",
                  "Action",
                  "Target",
                  "IP address",
                  "Result",
                ].map((x) => (
                  <th key={x} className="px-4 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((x, i) => (
                <tr key={i}>
                  <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                    {x.time}
                  </td>
                  <td className="px-4 py-4 text-slate-700">{x.actor}</td>
                  <td className="px-4 py-4 font-mono text-xs text-slate-700">
                    {x.action}
                  </td>
                  <td className="px-4 py-4 text-slate-600">{x.target}</td>
                  <td className="px-4 py-4 text-slate-600">{x.ip}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${x.result === "Success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
                    >
                      {x.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">
              No matching events.
            </p>
          )}
        </div>
      </div>
      <p className="text-xs text-slate-400">
        <ShieldAlert size={13} className="mr-1 inline" /> Production audit logs
        should be append-only, access-controlled and tamper-evident.
      </p>
    </div>
  );
}
