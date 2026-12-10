import { useState } from "react";
import { ClipboardList, Search, CalendarDays } from "lucide-react";
const exams = [
  {
    title: "Data Structures Assessment",
    institution: "CVR College",
    owner: "Mira Rao",
    date: "Dec 12, 2026",
    status: "Live",
    candidates: 240,
  },
  {
    title: "Java Fundamentals",
    institution: "Northstar Institute",
    owner: "Arjun Das",
    date: "Dec 14, 2026",
    status: "Scheduled",
    candidates: 180,
  },
  {
    title: "Python Screening Round",
    institution: "Pioneer University",
    owner: "Nisha Shah",
    date: "Dec 08, 2026",
    status: "Completed",
    candidates: 96,
  },
  {
    title: "SQL Skills Check",
    institution: "CVR College",
    owner: "Mira Rao",
    date: "Dec 18, 2026",
    status: "Draft",
    candidates: 120,
  },
];
export default function GlobalExamOverview() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const rows = exams.filter(
    (e) =>
      (e.title + " " + e.institution + " " + e.owner)
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (status === "All" || e.status === status),
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Global exam overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View assessments across all institutions.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Total exams", "642"],
          ["Live now", "12"],
          ["Scheduled", "48"],
          ["Completed this month", "186"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <p className="text-xs text-slate-500">{k}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{v}</p>
          </div>
        ))}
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
              placeholder="Search exams or institutions"
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 text-sm"
          >
            <option>All</option>
            {["Live", "Scheduled", "Completed", "Draft"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {[
                  "Assessment",
                  "Institution",
                  "Examiner",
                  "Date",
                  "Candidates",
                  "Status",
                ].map((x) => (
                  <th key={x} className="px-5 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((e) => (
                <tr key={e.title}>
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {e.title}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{e.institution}</td>
                  <td className="px-5 py-4 text-slate-600">{e.owner}</td>
                  <td className="px-5 py-4 text-slate-600">
                    <CalendarDays size={14} className="mr-1 inline" />
                    {e.date}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{e.candidates}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
