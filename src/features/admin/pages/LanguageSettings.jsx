import { useState } from "react";
import { Code2, Save } from "lucide-react";
const defaults = [
  { name: "C", version: "GCC 13.2", enabled: true, time: 2, memory: 256 },
  { name: "C++", version: "G++ 13.2", enabled: true, time: 2, memory: 256 },
  { name: "Java", version: "OpenJDK 21", enabled: true, time: 3, memory: 512 },
  {
    name: "Python",
    version: "CPython 3.12",
    enabled: true,
    time: 5,
    memory: 256,
  },
  {
    name: "JavaScript",
    version: "Node.js 22",
    enabled: true,
    time: 5,
    memory: 256,
  },
  { name: "Go", version: "Go 1.22", enabled: false, time: 3, memory: 256 },
];
export default function LanguageSettings({ onSave = () => {} }) {
  const [langs, setLangs] = useState(defaults);
  const [saved, setSaved] = useState(false);
  const update = (i, key, val) => {
    setLangs((a) => a.map((x, j) => (i === j ? { ...x, [key]: val } : x)));
    setSaved(false);
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Language settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Control supported runtimes and default resource limits.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2 border-b border-slate-100 p-5">
          <Code2 size={19} className="text-indigo-600" />
          <h2 className="font-semibold text-slate-900">
            Execution environments
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {langs.map((l, i) => (
            <div
              key={l.name}
              className="grid gap-4 p-5 md:grid-cols-[1.2fr_1fr_100px_120px_100px] md:items-center"
            >
              <div>
                <p className="font-semibold text-slate-800">{l.name}</p>
                <p className="text-xs text-slate-500">{l.version}</p>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={l.enabled}
                  onChange={(e) => update(i, "enabled", e.target.checked)}
                  className="accent-indigo-600"
                />{" "}
                Enabled
              </label>
              <label className="text-xs text-slate-500">
                Time (sec)
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={l.time}
                  onChange={(e) => update(i, "time", Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
                />
              </label>
              <label className="text-xs text-slate-500">
                Memory (MB)
                <input
                  type="number"
                  min="64"
                  max="2048"
                  step="64"
                  value={l.memory}
                  onChange={(e) => update(i, "memory", Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
                />
              </label>
              <span
                className={`text-xs font-medium ${l.enabled ? "text-emerald-700" : "text-slate-400"}`}
              >
                {l.enabled ? "Available" : "Disabled"}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 p-4">
          <p className="text-xs text-slate-500">
            Apply limits in isolated execution workers, not in the browser.
          </p>
          <button
            onClick={() => {
              onSave(langs);
              setSaved(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Save size={16} /> Save settings
          </button>
        </div>
      </div>
      {saved && (
        <p className="text-sm text-emerald-700">
          Settings captured locally. Connect the save callback to persist them.
        </p>
      )}
    </div>
  );
}
