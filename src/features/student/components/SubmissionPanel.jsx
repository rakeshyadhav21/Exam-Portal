import Badge from "../../../components/common/Badge";

const SubmissionPanel = ({ submissions = [] }) => (
  <section className="rounded-xl border border-slate-200 bg-white">
    <div className="border-b border-slate-200 px-4 py-3">
      <h3 className="text-sm font-semibold text-slate-800">Recent submissions</h3>
    </div>
    {submissions.length === 0 ? (
      <p className="px-4 py-8 text-center text-sm text-slate-500">No submissions yet.</p>
    ) : (
      <ul className="divide-y divide-slate-100">
        {submissions.map((submission) => (
          <li key={submission.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-slate-800">{submission.language}</p>
              <p className="mt-0.5 text-xs text-slate-500">{submission.time}</p>
            </div>
            <Badge variant={submission.status === "Accepted" ? "success" : submission.status === "Pending" ? "warning" : "danger"}>
              {submission.status}
            </Badge>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default SubmissionPanel;
