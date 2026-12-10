import { useVotableList } from "../../../shared/hooks/useVotableList";
import { FEEDBACK_IDS } from "../data/feedback";

export const useFeedback = () => useVotableList("feedback", FEEDBACK_IDS);
