import CardGridPage from "../../../shared/ui/CardGridPage";
import { useFeedback } from "../hooks/useFeedback";
import FeedbackCard from "./FeedbackCard";

const FeedbackPage = () => {
  const { items, isLoading, error, vote, isVoting } = useFeedback();

  return (
    <CardGridPage
      title="How's your experience in these college events?"
      className="pt-20 min-h-screen"
      isLoading={isLoading}
      error={error}
    >
      {items.map((feedback) => (
        <FeedbackCard
          key={feedback.id}
          feedback={feedback}
          isVoting={isVoting(feedback.id)}
          onVote={(type) => vote(feedback, type)}
        />
      ))}
    </CardGridPage>
  );
};

export default FeedbackPage;
