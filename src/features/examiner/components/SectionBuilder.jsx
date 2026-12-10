import { useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

const SectionBuilder = ({ sections = [], onChange }) => {
  const [draft, setDraft] = useState({ title: "", duration: "", marks: "" });

  const addSection = () => {
    if (!draft.title.trim()) return;
    onChange?.([...sections, { id: `section-${Date.now()}`, ...draft, order: sections.length + 1 }]);
    setDraft({ title: "", duration: "", marks: "" });
  };

  const removeSection = (id) => onChange?.(sections.filter((section) => section.id !== id));

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {sections.map((section, index) => (
          <div key={section.id} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
            <GripVertical size={17} className="text-slate-400" />
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-xs font-semibold text-blue-700">{index + 1}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-800">{section.title}</p><p className="text-xs text-slate-500">{section.duration || "No"} min · {section.marks || 0} marks</p></div>
            <button type="button" onClick={() => removeSection(section.id)} aria-label="Remove section" className="rounded p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
      <div className="grid gap-3 rounded-xl border border-dashed border-slate-300 p-4 sm:grid-cols-[1fr_130px_130px_auto] sm:items-end">
        <Input label="Section name" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. Programming" />
        <Input label="Duration (min)" type="number" value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} />
        <Input label="Marks" type="number" value={draft.marks} onChange={(e) => setDraft({ ...draft, marks: e.target.value })} />
        <Button onClick={addSection}><Plus size={16}/> Add</Button>
      </div>
    </div>
  );
};

export default SectionBuilder;
