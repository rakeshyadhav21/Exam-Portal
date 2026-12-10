import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const StatCard = ({
  title,
  value,
  change,
  trend = "up",
  icon: Icon,
  iconClassName = "bg-blue-50 text-blue-600",
}) => (
  <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
      </div>
      {Icon && (
        <div className={`rounded-lg p-3 ${iconClassName}`}>
          <Icon size={21} />
        </div>
      )}
    </div>
    {change && (
      <div className={`mt-4 flex items-center gap-1 text-xs font-medium ${trend === "down" ? "text-red-600" : "text-emerald-600"}`}>
        {trend === "down" ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
        <span>{change}</span>
        <span className="font-normal text-slate-500">vs. previous period</span>
      </div>
    )}
  </article>
);

export default StatCard;
