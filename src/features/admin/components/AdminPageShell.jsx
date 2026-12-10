import { ShieldCheck } from "lucide-react";
export default function AdminPageShell({ title, subtitle, children }) {
  return (
    <main className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
          <ShieldCheck size={14} /> CodeArena administration
        </div>
        {title && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </main>
  );
}
