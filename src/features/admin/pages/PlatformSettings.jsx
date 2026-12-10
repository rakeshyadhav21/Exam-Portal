import { useState } from "react";
import { Settings, Save, Globe, Lock, Bell } from "lucide-react";
export default function PlatformSettings({ onSave = () => {} }) {
  const [form, setForm] = useState({
    name: "CodeArena",
    supportEmail: "support@codearena.io",
    timezone: "Asia/Kolkata",
    maintenance: false,
    registration: true,
    mfa: true,
    session: 60,
    notice: "Scheduled maintenance will be announced here.",
  });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSaved(false);
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure platform identity, security and user-facing notices.
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <Globe size={18} className="text-indigo-600" /> General
          </h2>
          <label className="mt-5 block text-xs font-semibold text-slate-500">
            Platform name
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="mt-4 block text-xs font-semibold text-slate-500">
            Support email
            <input
              type="email"
              value={form.supportEmail}
              onChange={(e) => set("supportEmail", e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="mt-4 block text-xs font-semibold text-slate-500">
            Default timezone
            <select
              value={form.timezone}
              onChange={(e) => set("timezone", e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option>Asia/Kolkata</option>
              <option>UTC</option>
              <option>Asia/Singapore</option>
              <option>Europe/London</option>
            </select>
          </label>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <Lock size={18} className="text-indigo-600" /> Security & access
          </h2>
          {[
            ["Allow new registrations", "registration"],
            ["Require multi-factor authentication", "mfa"],
            ["Maintenance mode", "maintenance"],
          ].map(([label, key]) => (
            <label
              key={key}
              className="mt-5 flex items-center justify-between gap-3 text-sm text-slate-700"
            >
              {label}
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(e) => set(key, e.target.checked)}
                className="h-4 w-4 accent-indigo-600"
              />
            </label>
          ))}
          <label className="mt-5 block text-xs font-semibold text-slate-500">
            Session timeout (minutes)
            <input
              type="number"
              min="5"
              max="1440"
              value={form.session}
              onChange={(e) => set("session", Number(e.target.value))}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <Bell size={18} className="text-indigo-600" /> Announcement banner
          </h2>
          <textarea
            rows={3}
            value={form.notice}
            onChange={(e) => set("notice", e.target.value)}
            className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-sm"
            placeholder="Message shown to users"
          />
        </section>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-emerald-700">
          {saved
            ? "Settings saved locally. Connect onSave to persist changes."
            : ""}
        </p>
        <button
          onClick={() => {
            onSave(form);
            setSaved(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Save size={16} /> Save platform settings
        </button>
      </div>
    </div>
  );
}
