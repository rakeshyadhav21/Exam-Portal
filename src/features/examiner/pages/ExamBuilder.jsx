import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ExaminerPageShell from "../components/ExaminerPageShell";
import ExamForm from "../components/ExamForm";
import SectionBuilder from "../components/SectionBuilder";
import Button from "../../../components/common/Button";
import { validateExam } from "../../../utils/validators";
import { examService } from "../../../services/examService";

const unwrap = (payload) => payload?.data ?? payload?.exam ?? payload?.result ?? payload;
const buildInitialValues = (exam) => ({
  title: exam?.title ?? "", description: exam?.description ?? "",
  duration: String(exam?.duration ?? 60), totalMarks: String(exam?.totalMarks ?? 100),
  passMarks: String(exam?.passMarks ?? 40), attemptLimit: String(exam?.attemptLimit ?? 1),
  mode: exam?.mode ?? "standard", resultRelease: exam?.resultRelease ?? "manual",
  autoSubmit: exam?.autoSubmit ?? true, startAt: exam?.startAt ?? "", endAt: exam?.endAt ?? "",
  negativeMarking: exam?.negativeMarking ?? false, shuffleQuestions: exam?.shuffleQuestions ?? false,
  allowLateEntry: exam?.allowLateEntry ?? false,
});
const buildInitialSections = (sections = []) => sections.map((section, index) => (
  typeof section === "string"
    ? { id: `section-${index + 1}`, title: section, duration: "", marks: "" }
    : { ...section, id: section.id ?? `section-${index + 1}`, title: section.title ?? section.name ?? "" }
));

const ExamBuilder = ({ onSaveDraft, onPublish }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { examId } = useParams();
  const [values, setValues] = useState(() => buildInitialValues(location.state?.exam));
  const [sections, setSections] = useState(() => buildInitialSections(location.state?.exam?.sections));
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [loadingExam, setLoadingExam] = useState(Boolean(examId && !location.state?.exam));

  useEffect(() => {
    if (!examId || location.state?.exam) return;
    let active = true;
    setLoadingExam(true);
    examService.get(examId).then((response) => {
      if (!active) return;
      const exam = unwrap(response);
      setValues(buildInitialValues(exam));
      setSections(buildInitialSections(exam?.sections));
    }).catch((error) => {
      if (active) setMessage(error.message || "Unable to load this exam.");
    }).finally(() => {
      if (active) setLoadingExam(false);
    });
    return () => { active = false; };
  }, [examId, location.state]);

  const save = async (publish = false) => {
    const validation = validateExam(values);
    if (Object.keys(validation).length) {
      setErrors(validation);
      setMessage("Correct the highlighted fields before saving.");
      return;
    }
    setBusy(true);
    setErrors({});
    setMessage("");
    const payload = {
      ...values,
      duration: Number(values.duration),
      totalMarks: Number(values.totalMarks),
      passMarks: Number(values.passMarks),
      attemptLimit: Number(values.attemptLimit),
      sections,
    };
    try {
      let saved;
      if (publish && onPublish) {
        saved = await onPublish(payload);
      } else if (!publish && onSaveDraft) {
        saved = await onSaveDraft(payload);
      } else {
        saved = examId ? await examService.update(examId, payload) : await examService.create(payload);
      }
      const record = unwrap(saved);
      const savedId = record?.id ?? record?._id ?? examId;
      if (publish && !onPublish) {
        if (!savedId) throw new Error("The API did not return an exam ID; the exam could not be published.");
        await examService.publish(savedId);
      }
      setMessage(publish ? "Exam published successfully." : "Draft saved successfully.");
      if (!examId && savedId) navigate(`/examiner/exams/${savedId}/edit`, { replace: true, state: { exam: record } });
    } catch (error) {
      setMessage(error.message || "Unable to save the exam. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <ExaminerPageShell title={examId ? "Edit exam" : "Exam builder"} subtitle="Configure assessment details, sections and exam policies.">
    <div className="mx-auto max-w-4xl space-y-6">
      {loadingExam ? <p role="status" className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading exam…</p> : <>
        <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="mb-5 font-semibold text-slate-900">Basic configuration</h2><ExamForm values={values} onChange={setValues} errors={errors}/></section>
        <section className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="mb-2 font-semibold text-slate-900">Exam sections</h2><p className="mb-5 text-sm text-slate-500">Organize questions into sections and configure their duration and marks.</p><SectionBuilder sections={sections} onChange={setSections}/></section>
        {message && <p role="status" className="text-sm text-blue-700">{message}</p>}
        <div className="flex flex-wrap justify-between gap-3"><Button variant="outline" onClick={() => navigate("/examiner/exams")}>Cancel</Button><div className="flex gap-2"><Button variant="secondary" onClick={() => save(false)} loading={busy} disabled={busy}>Save draft</Button><Button onClick={() => save(true)} loading={busy} disabled={busy}>Publish exam</Button></div></div>
      </>}
    </div>
  </ExaminerPageShell>;
};

export default ExamBuilder;
