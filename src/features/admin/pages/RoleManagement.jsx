import { useState } from "react";
import { Shield, Plus, LockKeyhole } from "lucide-react";
const initial = [
  { name: "Platform Admin", users: 3, description: "Full platform configuration and oversight.", permissions: ["Manage users", "Manage institutions", "Manage exams", "View audit logs", "Configure platform"], locked: true },
  { name: "Institution Admin", users: 18, description: "Manage one institution and its members.", permissions: ["Manage institution users", "Assign examiners", "View institution reports"], locked: false },
  { name: "Examiner", users: 76, description: "Create, publish and grade assessments.", permissions: ["Create exams", "Manage question bank", "Grade submissions"], locked: false },
  { name: "Student", users: 12383, description: "Attempt assigned exams and view results.", permissions: ["Attempt exams", "View own results"], locked: true },
];
const permissionOptions = ["Manage users", "Manage institutions", "Manage exams", "View audit logs", "Configure platform", "Manage institution users", "Assign examiners", "View institution reports", "Create exams", "Manage question bank", "Grade submissions", "Attempt exams", "View own results"];

export default function RoleManagement({ onSave }) {
  const [roles, setRoles] = useState(initial);
  const [selected, setSelected] = useState(0);
  const [draft, setDraft] = useState(roles[0]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const choose = (index) => {
    setSelected(index);
    setDraft(roles[index]);
    setNotice("");
  };

  const addRole = () => {
    const next = { name: `Custom role ${roles.length}`, users: 0, description: "Custom role", permissions: [], locked: false };
    setRoles((current) => [...current, next]);
    setSelected(roles.length);
    setDraft(next);
    setNotice("New role created locally. Save it through the connected API to persist it.");
  };

  const save = async () => {
    if (!draft.name.trim()) {
      setNotice("Role name is required.");
      return;
    }
    if (typeof onSave !== "function") {
      setNotice("Role management is not connected. Changes remain only in this page.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      await onSave(draft);
      setRoles((current) => current.map((role, index) => index === selected ? draft : role));
      setNotice("Role saved successfully.");
    } catch (error) {
      setNotice(error.message || "Unable to save role changes.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold text-slate-900">Role management</h1><p className="mt-1 text-sm text-slate-500">Configure role definitions and permission boundaries.</p></div>
        <button type="button" onClick={addRole} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"><Plus size={16}/> New role</button>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-2">
          {roles.map((role, index) => <button type="button" key={`${role.name}-${index}`} onClick={() => choose(index)} className={`w-full rounded-xl border p-4 text-left ${selected === index ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
            <div className="flex items-center justify-between"><span className="font-semibold text-slate-800">{role.name}</span><span className="text-xs text-slate-500">{role.users.toLocaleString()} users</span></div>
            <p className="mt-1 text-xs text-slate-500">{role.description}</p>
          </button>)}
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex items-center gap-2"><Shield className="text-indigo-600" size={20}/><h2 className="font-semibold text-slate-900">Permissions</h2></div>
          <label className="mt-5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Role name</label>
          <input value={draft.name} disabled={draft.locked} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm disabled:bg-slate-50"/>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {permissionOptions.map((permission) => <label key={permission} className="flex items-center gap-2 rounded-xl border border-slate-100 p-3 text-sm text-slate-700">
              <input type="checkbox" checked={draft.permissions.includes(permission)} disabled={draft.locked} onChange={(event) => setDraft((current) => ({ ...current, permissions: event.target.checked ? [...new Set([...current.permissions, permission])] : current.permissions.filter((item) => item !== permission) }))} className="accent-indigo-600"/>
              {permission}
            </label>)}
          </div>
          {draft.locked && <p className="mt-4 flex items-center gap-2 text-xs text-amber-700"><LockKeyhole size={14}/> This built-in role is protected from editing.</p>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><span role="status" className="text-xs text-slate-600">{notice}</span><button type="button" disabled={draft.locked || busy} onClick={save} className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40">{busy ? "Saving…" : "Save changes"}</button></div>
        </section>
      </div>
    </div>
  );
}
