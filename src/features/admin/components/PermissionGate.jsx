import { LockKeyhole } from "lucide-react";
export default function PermissionGate({ allowed, children, fallback }) {
  if (allowed) return children;
  return (
    fallback || (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <LockKeyhole size={24} className="text-slate-400" />
        <h2 className="mt-3 font-semibold text-slate-800">Access restricted</h2>
        <p className="mt-1 text-sm text-slate-500">
          You do not have permission to view this section.
        </p>
      </div>
    )
  );
}
