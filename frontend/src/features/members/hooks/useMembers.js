import { useVotableList } from "../../../shared/hooks/useVotableList";
import { MEMBER_IDS } from "../data/members";

export const useMembers = () => useVotableList("members", MEMBER_IDS);
