import VoteCard from "../../../shared/ui/VoteCard";
import { ENTITY_IMAGES } from "../data/entities";

const EntityCard = ({ entity, isVoting, onVote }) => (
  <VoteCard
    image={ENTITY_IMAGES[entity.id]}
    imageAlt={`Logo of ${entity.shortName}`}
    item={entity}
    positiveKey="upvotes"
    negativeKey="downvotes"
    positiveType="up"
    negativeType="down"
    isVoting={isVoting}
    onVote={onVote}
  >
    <div className="font-bold text-purple-600 text-lg mb-1 text-center">
      {entity.shortName}
    </div>
    <div className="text-purple-400 text-sm text-center mb-2">{entity.name}</div>
  </VoteCard>
);

export default EntityCard;
