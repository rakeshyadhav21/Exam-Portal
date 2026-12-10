const defaultLanguages = [
  { value: "c", label: "C" },
  { value: "cpp", label: "C++" },
  { value: "java", label: "Java" },
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
];

const LanguageSelector = ({ value, onChange, languages = defaultLanguages, disabled = false }) => (
  <label className="flex items-center gap-2 text-sm text-slate-500">
    <span className="hidden sm:inline">Language</span>
    <select
      value={value}
      disabled={disabled}
      onChange={(event) => onChange?.(event.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
    >
      {languages.map((language) => (
        <option key={language.value} value={language.value}>{language.label}</option>
      ))}
    </select>
  </label>
);

export default LanguageSelector;
