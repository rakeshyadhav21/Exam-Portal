export default function SettingsSection({
  title,
  description,
  children,
  actions,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>
      <div className="p-5">{children}</div>
      {actions && (
        <div className="border-t border-slate-100 px-5 py-4">{actions}</div>
      )}
    </section>
  );
}
