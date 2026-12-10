import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock3, FileCheck2 } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import Badge from "../../../components/common/Badge";
import Button from "../../../components/common/Button";

const SubmissionStatus = ({ status = "Queued", submissionId = "SUB-2026-001" }) => (
  <StudentPageShell title="Submission status" subtitle="Track the evaluation of your submitted assessment.">
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        {status === "Accepted" ? <CheckCircle2 size={32}/> : status === "Queued" || status === "Pending" ? <Clock3 size={32}/> : <FileCheck2 size={32}/>}
      </div>
      <h2 className="mt-5 text-xl font-bold text-slate-900">Submission received</h2>
      <p className="mt-2 text-sm text-slate-500">Your submission has been recorded. Evaluation updates will appear here when available.</p>
      <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left">
        <div className="flex items-center justify-between gap-3"><span className="text-sm text-slate-500">Submission ID</span><span className="font-mono text-sm text-slate-800">{submissionId}</span></div>
        <div className="mt-3 flex items-center justify-between gap-3"><span className="text-sm text-slate-500">Evaluation status</span><Badge variant={status === "Accepted" ? "success" : "warning"}>{status}</Badge></div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/student/history"><Button variant="outline">View exam history</Button></Link>
        <Link to="/student"><Button>Back to dashboard</Button></Link>
      </div>
    </div>
  </StudentPageShell>
);

export default SubmissionStatus;
