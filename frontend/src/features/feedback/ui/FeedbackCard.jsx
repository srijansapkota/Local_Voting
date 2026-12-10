import VoteCard from "../../../shared/ui/VoteCard";
import { FEEDBACK_IMAGES } from "../data/feedback";

const LONG_QUESTION_LENGTH = 75;

const FeedbackCard = ({ feedback, isVoting, onVote }) => {
  const isLong = feedback.question?.length > LONG_QUESTION_LENGTH;

  return (
    <VoteCard
      image={FEEDBACK_IMAGES[feedback.id]}
      imageAlt={`Feedback: ${feedback.question}`}
      item={feedback}
      positiveKey="like"
      negativeKey="dislike"
      positiveType="like"
      negativeType="dislike"
      isVoting={isVoting}
      onVote={onVote}
      className={isLong ? "max-w-3xl" : "max-w-sm"}
    >
      <div
        className={`font-bold text-purple-600 mb-1 text-center ${
          isLong ? "text-sm" : "text-lg"
        }`}
      >
        {feedback.question}
      </div>
    </VoteCard>
  );
};

export default FeedbackCard;
