import { useState } from "react";
import { Play, Send, RotateCcw } from "lucide-react";
import CodeEditor from "../components/CodeEditor";
import LanguageSelector from "../components/LanguageSelector";
import CustomInput from "../components/CustomInput";
import CodeOutput from "../components/CodeOutput";
import SubmissionPanel from "../components/SubmissionPanel";
import Button from "../../../components/common/Button";
import Badge from "../../../components/common/Badge";

const starterCode = {
  javascript: "function solve(input) {\n  // Write your solution here\n}\n\nconst fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\nsolve(input);",
  python: "def solve():\n    # Write your solution here\n    pass\n\nif __name__ == '__main__':\n    solve()",
  java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your solution here\n    }\n}",
  cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}",
  c: "#include <stdio.h>\n\nint main(void) {\n    // Write your solution here\n    return 0;\n}",
};

const CodingWorkspace = ({ problem, onRun, onSubmit, submissions = [] }) => {
  const [language, setLanguage] = useState("javascript");
  const [codeByLanguage, setCodeByLanguage] = useState({});
  const [customInput, setCustomInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("Ready");
  const [busy, setBusy] = useState(false);
  const code = codeByLanguage[language] ?? starterCode[language];

  const updateCode = (value) => setCodeByLanguage((current) => ({ ...current, [language]: value }));

  const runCode = async () => {
    if (typeof onRun !== "function") {
      setOutput("Code execution is not connected. Configure the judge API before running submissions.");
      setStatus("Not configured");
      return;
    }
    setBusy(true);
    setStatus("Running");
    setOutput("");
    try {
      const result = await onRun({ code, language, input: customInput });
      setOutput(result?.stdout ?? result?.output ?? "Execution completed without output.");
      setStatus(result?.status ?? "Completed");
    } catch (error) {
      setOutput(error.message || "Unable to run code.");
      setStatus("Error");
    } finally {
      setBusy(false);
    }
  };

  const submitCode = async () => {
    if (typeof onSubmit !== "function") {
      setOutput("Code submission is not connected. Your code has not been submitted.");
      setStatus("Not configured");
      return;
    }
    setBusy(true);
    setStatus("Submitting");
    setOutput("");
    try {
      const result = await onSubmit({ code, language });
      setOutput(result?.message || "Submission received. Evaluation status will appear here.");
      setStatus(result?.status || "Queued");
    } catch (error) {
      setOutput(error.message || "Unable to submit code.");
      setStatus("Error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
        <div><p className="text-sm font-semibold">{problem?.title || "Sum of Two Numbers"}</p><p className="text-xs text-slate-400">Coding workspace</p></div>
        <div className="flex items-center gap-2"><Badge variant="info">Draft autosave requires API</Badge><LanguageSelector value={language} onChange={setLanguage}/></div>
      </header>
      <main className="grid min-h-[calc(100vh-65px)] lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.4fr)]">
        <section className="border-b border-slate-800 p-5 lg:border-b-0 lg:border-r lg:p-6">
          <div className="mb-5 flex items-center justify-between"><h2 className="text-base font-semibold">Problem statement</h2><Badge variant="success">{problem?.difficulty || "Easy"}</Badge></div>
          <p className="text-sm leading-7 text-slate-300">{problem?.statement || "Read two integers and print their sum."}</p>
          <div className="mt-6"><h3 className="text-sm font-semibold">Input format</h3><p className="mt-2 text-sm leading-6 text-slate-400">{problem?.inputFormat || "Two space-separated integers."}</p></div>
          <div className="mt-5"><h3 className="text-sm font-semibold">Output format</h3><p className="mt-2 text-sm leading-6 text-slate-400">{problem?.outputFormat || "Print one integer representing their sum."}</p></div>
          <div className="mt-5"><h3 className="text-sm font-semibold">Example</h3><div className="mt-2 grid grid-cols-2 gap-3"><div><p className="mb-1 text-xs text-slate-500">Input</p><pre className="rounded-lg bg-slate-900 p-3 text-sm text-slate-300">5 10</pre></div><div><p className="mb-1 text-xs text-slate-500">Output</p><pre className="rounded-lg bg-slate-900 p-3 text-sm text-slate-300">15</pre></div></div></div>
          <div className="mt-5"><h3 className="text-sm font-semibold">Constraints</h3><p className="mt-2 text-sm text-slate-400">{problem?.constraints || "Values fit within the selected language's integer range."}</p></div>
        </section>
        <section className="min-w-0 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">Code editor</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" className="text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => updateCode(starterCode[language])}><RotateCcw size={14}/> Reset</Button>
              <Button size="sm" onClick={runCode} loading={busy} disabled={busy}><Play size={14}/> Run</Button>
              <Button size="sm" variant="success" onClick={submitCode} loading={busy} disabled={busy}><Send size={14}/> Submit</Button>
            </div>
          </div>
          <CodeEditor language={language} value={code} onChange={updateCode} height="430px"/>
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <CustomInput value={customInput} onChange={setCustomInput}/>
            <CodeOutput result={output} status={status}/>
          </div>
          <div className="mt-4"><SubmissionPanel submissions={submissions}/></div>
        </section>
      </main>
    </div>
  );
};

export default CodingWorkspace;
