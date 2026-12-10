import Editor from "@monaco-editor/react";

const CodeEditor = ({
  value = "",
  onChange,
  language = "javascript",
  theme = "vs-dark",
  height = "420px",
  readOnly = false,
}) => (
  <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#1e1e1e]">
    <Editor
      height={height}
      language={language}
      theme={theme}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue ?? "")}
      options={{
        readOnly,
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: "on",
        roundedSelection: false,
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        padding: { top: 14 },
      }}
    />
  </div>
);

export default CodeEditor;
