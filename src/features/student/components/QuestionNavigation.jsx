import Button from "../../../components/common/Button";

const QuestionNavigation = ({
  currentIndex,
  total,
  onPrevious,
  onNext,
  onMarkReview,
  onClear,
  onSubmit,
  isMarked = false,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={onPrevious} disabled={currentIndex === 0}>
        Previous
      </Button>
      <Button size="sm" onClick={onNext} disabled={currentIndex >= total - 1}>
        Save & next
      </Button>
    </div>
    <div className="flex flex-wrap gap-2">
      <Button variant="ghost" size="sm" onClick={onClear}>Clear answer</Button>
      <Button variant="outline" size="sm" onClick={onMarkReview}>
        {isMarked ? "Remove review mark" : "Mark for review"}
      </Button>
      {onSubmit && <Button variant="danger" size="sm" onClick={onSubmit}>Submit exam</Button>}
    </div>
  </div>
);

export default QuestionNavigation;
