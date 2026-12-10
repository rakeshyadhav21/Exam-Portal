import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, Flag, Send } from "lucide-react";
import ExamTimer from "../components/ExamTimer";
import QuestionPalette from "../components/QuestionPalette";
import MCQPanel from "../components/MCQPanel";
import QuestionNavigation from "../components/QuestionNavigation";
import Button from "../../../components/common/Button";
import Badge from "../../../components/common/Badge";

const demoQuestions = [
  { id: "q1", type: "single", marks: 2, text: "Which data structure follows the LIFO principle?", options: [{ id: "a", text: "Queue" }, { id: "b", text: "Stack" }, { id: "c", text: "Linked List" }, { id: "d", text: "Tree" }] },
  { id: "q2", type: "single", marks: 2, text: "Which SQL command is used to retrieve data from a table?", options: [{ id: "a", text: "INSERT" }, { id: "b", text: "UPDATE" }, { id: "c", text: "SELECT" }, { id: "d", text: "DELETE" }] },
  { id: "q3", type: "multiple", marks: 3, text: "Which of the following are programming languages?", options: [{ id: "a", text: "JavaScript" }, { id: "b", text: "HTML" }, { id: "c", text: "Python" }, { id: "d", text: "Java" }] },
];

const ExamRoom = ({
  questions = demoQuestions,
  deadline,
  onSaveAnswer,
  onSubmitExam,
  attemptTitle = "Campus Coding Assessment",
}) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const question = questions[currentIndex];

  const answeredCount = useMemo(() => Object.values(answers).filter((value) =>
    Array.isArray(value) ? value.length > 0 : value !== undefined && value !== ""
  ).length, [answers]);

  const updateAnswer = async (value) => {
    if (!question) return;
    setAnswers((current) => ({ ...current, [question.id]: value }));
    onSaveAnswer?.(question.id, value);
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await onSubmitExam?.({ answers });
      navigate("/student/submission-status");
    } finally {
      setSubmitting(false);
    }
  };

  if (!question) return <div className="p-8 text-center">No questions available.</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div><p className="text-sm font-semibold text-slate-900">{attemptTitle}</p><p className="text-xs text-slate-500">Exam in progress</p></div>
        <div className="flex items-center gap-3"><Badge variant="success">{answeredCount}/{questions.length} answered</Badge><ExamTimer deadline={deadline} initialSeconds={5400} onExpire={submit}/><Button size="sm" variant="danger" onClick={submit} loading={submitting}><Send size={15}/> Submit</Button></div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-5 p-4 lg:grid-cols-[minmax(0,1fr)_300px] sm:p-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Question {currentIndex + 1} of {questions.length}</p><p className="mt-1 text-xs text-slate-500">Section 1 · General assessment</p></div>
            <Badge>{question.marks} marks</Badge>
          </div>
          <MCQPanel question={question} value={answers[question.id]} onChange={updateAnswer}/>
          <div className="mt-10">
            <QuestionNavigation
              currentIndex={currentIndex}
              total={questions.length}
              onPrevious={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              onNext={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))}
              onClear={() => updateAnswer("")}
              onMarkReview={() => setMarked((current) => current.includes(question.id) ? current.filter((id) => id !== question.id) : [...current, question.id])}
              isMarked={marked.includes(question.id)}
            />
          </div>
        </section>

        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Question palette</h2>
            <p className="mb-4 mt-1 text-xs text-slate-500">Select a question to navigate.</p>
            <QuestionPalette questions={questions} currentIndex={currentIndex} answers={answers} markedForReview={marked} onSelect={setCurrentIndex}/>
          </section>
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex gap-2"><AlertCircle size={17} className="mt-0.5 text-blue-600"/><p className="text-xs leading-5 text-blue-800">Your exam deadline is controlled by the server. The displayed timer is an informational countdown.</p></div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default ExamRoom;
