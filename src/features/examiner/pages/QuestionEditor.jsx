import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ExaminerPageShell from "../components/ExaminerPageShell";
import QuestionForm from "../components/QuestionForm";
import Button from "../../../components/common/Button";

const QuestionEditor = ({ initialQuestion, onSave }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const question = initialQuestion ?? location.state?.question;
  const [values, setValues] = useState(() => question || { title: "", statement: "", type: "single", marks: "1", difficulty: "medium", tags: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!values.title.trim() || !values.statement.trim()) {
      setMessage("Question title and statement are required.");
      return;
    }
    if (typeof onSave !== "function") {
      setMessage("Question saving is not connected. No question was saved.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      await onSave({ ...values, marks: Number(values.marks) });
      setMessage("Question saved successfully.");
    } catch (error) {
      setMessage(error.message || "Unable to save this question. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <ExaminerPageShell title={question ? "Edit question" : "Create question"} subtitle="Add question content and classification details.">
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
      <QuestionForm values={values} onChange={setValues}/>
      {message && <p role="status" className="mt-4 text-sm text-blue-700">{message}</p>}
      <div className="mt-6 flex justify-between"><Button variant="outline" onClick={() => navigate("/examiner/questions")}>Cancel</Button><Button onClick={save} loading={busy} disabled={busy}>Save question</Button></div>
    </div>
  </ExaminerPageShell>;
};

export default QuestionEditor;
