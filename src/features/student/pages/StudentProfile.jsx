import { useState } from "react";
import { UserRound } from "lucide-react";
import StudentPageShell from "../components/StudentPageShell";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";

const StudentProfile = ({ profile, onSave }) => {
  const [values, setValues] = useState(profile || {
    name: "Alex Morgan",
    email: "alex@example.com",
    candidateId: "CA-2026-0142",
    institution: "Example Institute of Technology",
    department: "Computer Science",
    course: "B.Tech",
    graduationYear: "2026",
  });
  const [saved, setSaved] = useState(false);

  const update = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setSaved(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSave?.(values);
    setSaved(true);
  };

  return (
    <StudentPageShell title="My profile" subtitle="View and update your candidate information.">
      <form onSubmit={submit} className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-6 flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600"><UserRound size={23}/></div><div><h2 className="font-semibold text-slate-900">Personal information</h2><p className="text-xs text-slate-500">Keep your candidate details up to date.</p></div></div>
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            ["name", "Full name"], ["email", "Email address"], ["candidateId", "Candidate ID"],
            ["institution", "Institution"], ["department", "Department"], ["course", "Course"],
            ["graduationYear", "Graduation year"],
          ].map(([name, label]) => (
            <Input key={name} name={name} label={label} value={values[name]} onChange={(event) => update(name, event.target.value)} disabled={name === "email" || name === "candidateId"}/>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3"><Button type="submit">Save changes</Button>{saved && <span role="status" className="text-sm text-emerald-600">Profile saved.</span>}</div>
      </form>
    </StudentPageShell>
  );
};

export default StudentProfile;
