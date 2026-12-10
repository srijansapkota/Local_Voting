import VoteCard from "../../../shared/ui/VoteCard";
import { MEMBER_IMAGES } from "../data/members";

const MemberCard = ({ member, isVoting, onVote }) => (
  <VoteCard
    image={MEMBER_IMAGES[member.id]}
    imageAlt={`Portrait of ${member.name}`}
    item={member}
    positiveKey="like"
    negativeKey="dislike"
    positiveType="like"
    negativeType="dislike"
    isVoting={isVoting}
    onVote={onVote}
  >
    <div className="font-bold text-purple-600 text-lg mb-1 text-center">
      <div>{member.name}</div>
      <div className="text-purple-400 text-sm">{member.designation}</div>
    </div>
  </VoteCard>
);

export default MemberCard;
