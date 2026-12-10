const QuestionPalette = ({
  questions = [],
  currentIndex = 0,
  answers = {},
  markedForReview = [],
  onSelect,
}) => {
  const getStatus = (question, index) => {
    if (markedForReview.includes(question.id)) return "review";
    if (answers[question.id] !== undefined && answers[question.id] !== "") return "answered";
    if (index === currentIndex) return "current";
    return "unanswered";
  };

  const styles = {
    current: "border-blue-600 bg-blue-600 text-white",
    answered: "border-emerald-500 bg-emerald-50 text-emerald-700",
    review: "border-amber-400 bg-amber-50 text-amber-700",
    unanswered: "border-slate-200 bg-white text-slate-600 hover:border-slate-400",
  };

  return (
    <div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
        {questions.map((question, index) => {
          const status = getStatus(question, index);
          return (
            <button
              key={question.id}
              type="button"
              onClick={() => onSelect?.(index)}
              aria-label={`Go to question ${index + 1}, ${status}`}
              className={`flex aspect-square items-center justify-center rounded-lg border text-sm font-semibold transition ${styles[status]}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
        <span> <i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500"/>Answered</span>
        <span> <i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-amber-400"/>Review</span>
        <span> <i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm border border-slate-300"/>Unanswered</span>
        <span> <i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-blue-600"/>Current</span>
      </div>
    </div>
  );
};

export default QuestionPalette;
