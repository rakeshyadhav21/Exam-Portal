import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  Server,
  Database,
  Mail,
  Cpu,
} from "lucide-react";
const services = [
  {
    name: "Core API",
    state: "Operational",
    latency: "84 ms",
    uptime: "99.99%",
    icon: Server,
  },
  {
    name: "Primary database",
    state: "Operational",
    latency: "12 ms",
    uptime: "99.98%",
    icon: Database,
  },
  {
    name: "Code execution queue",
    state: "Operational",
    latency: "1.2 s",
    uptime: "99.90%",
    icon: Cpu,
  },
  {
    name: "Email delivery",
    state: "Degraded",
    latency: "—",
    uptime: "97.40%",
    icon: Mail,
  },
];
export default function SystemHealth() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System health</h1>
        <p className="mt-1 text-sm text-slate-500">
          Service availability and operational indicators.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Overall uptime", "99.92%"],
          ["Average API latency", "84 ms"],
          ["Queue depth", "18 jobs"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{k}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2 border-b border-slate-100 p-5">
          <Activity className="text-indigo-600" size={19} />
          <h2 className="font-semibold text-slate-900">Service status</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {services.map((s) => (
            <div key={s.name} className="flex flex-wrap items-center gap-4 p-5">
              <span className="rounded-xl bg-slate-100 p-2 text-slate-600">
                <s.icon size={19} />
              </span>
              <div className="min-w-40 flex-1">
                <p className="font-semibold text-slate-800">{s.name}</p>
                <p className="text-xs text-slate-500">
                  Last checked moments ago
                </p>
              </div>
              <div className="text-sm text-slate-600">
                <p>{s.latency}</p>
                <p className="text-xs text-slate-400">Latency</p>
              </div>
              <div className="text-sm text-slate-600">
                <p>{s.uptime}</p>
                <p className="text-xs text-slate-400">30-day uptime</p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${s.state === "Operational" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
              >
                {s.state === "Operational" ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <AlertTriangle size={13} />
                )}{" "}
                {s.state}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-slate-400">
        Illustrative status values. Connect health checks, metrics and alerting
        from your infrastructure.
      </p>
    </div>
  );
}
