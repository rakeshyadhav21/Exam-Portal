import Badge from "../../../components/common/Badge";

const CodeOutput = ({ result, status = "Ready", error }) => (
  <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
      <h3 className="text-sm font-semibold text-slate-800">Execution output</h3>
      <Badge variant={error ? "danger" : status === "Accepted" ? "success" : "default"}>
        {error ? "Error" : status}
      </Badge>
    </div>
    <pre className="min-h-28 overflow-x-auto whitespace-pre-wrap break-words bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100">
      {error || result || "Run your code to see output here."}
    </pre>
  </section>
);

export default CodeOutput;
