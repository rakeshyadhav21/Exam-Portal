import { Link } from "react-router-dom";
import { Users, ClipboardList, Building2, Activity, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Total users", value: "12,480", change: "+8.2%", icon: Users },
  { label: "Active exams", value: "36", change: "8 scheduled today", icon: ClipboardList },
  { label: "Institutions", value: "84", change: "+4 this month", icon: Building2 },
  { label: "Platform uptime", value: "99.9%", change: "Last 30 days", icon: Activity },
];

const activity = [
  ["09:42", "New institution registered", "Northstar Institute", "success"],
  ["09:18", "Exam published", "DSA Assessment · Spring cohort", "info"],
  ["08:56", "User role updated", "examiner@northstar.edu", "warning"],
  ["08:31", "Security policy changed", "Password policy", "info"],
];

export default function AdminDashboard() {
  return <div className="space-y-6">
    <div><p className="text-sm font-medium text-indigo-600">Platform overview</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Admin dashboard</h1><p className="mt-1 text-sm text-slate-500">Monitor platform activity, users and system health.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({label,value,change,icon:Icon}) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><span className="rounded-xl bg-indigo-50 p-2 text-indigo-600"><Icon size={19}/></span></div><div className="mt-3 text-2xl font-bold text-slate-900">{value}</div><p className="mt-1 text-xs text-slate-500">{change}</p></div>)}</div>
    <div className="grid gap-6 xl:grid-cols-3">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2"><div className="flex items-center justify-between"><h2 className="font-semibold text-slate-900">Recent platform activity</h2><Link to="/admin/audit-logs" className="text-sm font-medium text-indigo-600">View audit logs</Link></div><div className="mt-4 divide-y divide-slate-100">{activity.map(([time,title,detail,type])=><div key={time} className="flex items-start gap-3 py-4"><span className="w-12 pt-0.5 text-xs text-slate-400">{time}</span><span className={`mt-1.5 h-2 w-2 rounded-full ${type==="success"?"bg-emerald-500":type==="warning"?"bg-amber-500":"bg-indigo-500"}`}/><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-800">{title}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div></div>)}</div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-900">System status</h2><div className="mt-4 space-y-4">{[["API services","Illustrative"],["Code execution workers","Illustrative"],["Database","Illustrative"],["Email delivery","Illustrative"]].map(([name,status])=><div key={name} className="flex items-center justify-between gap-2"><span className="text-sm text-slate-600">{name}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{status}</span></div>)}</div><div className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-800"><AlertTriangle size={15} className="mr-1 inline"/> Connect live health checks before using these values operationally.</div></section>
    </div>
  </div>;
}
