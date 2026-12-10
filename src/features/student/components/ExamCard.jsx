import { CalendarDays, Clock3, FileQuestion, ArrowRight } from "lucide-react";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const statusVariant = {
  Available: "success",
  Upcoming: "info",
  "In Progress": "warning",
  Completed: "default",
};

const ExamCard = ({ exam, onAction }) => (
  <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600">{exam.category || "Assessment"}</p>
        <h3 className="mt-2 text-base font-semibold text-slate-900">{exam.title}</h3>
      </div>
      <Badge variant={statusVariant[exam.status] || "default"}>{exam.status}</Badge>
    </div>
    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{exam.description}</p>
    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
      <span className="inline-flex items-center gap-1.5"><Clock3 size={14}/>{exam.duration} min</span>
      <span className="inline-flex items-center gap-1.5"><FileQuestion size={14}/>{exam.questions} questions</span>
      <span className="inline-flex items-center gap-1.5"><CalendarDays size={14}/>{exam.date}</span>
    </div>
    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
      <span className="text-xs text-slate-500">{exam.marks} marks</span>
      <Button size="sm" onClick={() => onAction?.(exam)}>
        {exam.actionLabel || "View details"} <ArrowRight size={15}/>
      </Button>
    </div>
  </article>
);

export default ExamCard;
