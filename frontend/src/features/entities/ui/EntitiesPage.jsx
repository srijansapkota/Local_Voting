import CardGridPage from "../../../shared/ui/CardGridPage";
import { useEntities } from "../hooks/useEntities";
import EntityCard from "./EntityCard";

const EntitiesPage = () => {
  const { items, isLoading, error, vote, isVoting } = useEntities();

  return (
    <CardGridPage
      title="How's your experience in these college buildings?"
      className="pt-20 min-h-screen"
      isLoading={isLoading}
      error={error}
    >
      {items.map((entity) => (
        <EntityCard
          key={entity.id}
          entity={entity}
          isVoting={isVoting(entity.id)}
          onVote={(type) => vote(entity, type)}
        />
      ))}
    </CardGridPage>
  );
};

export default EntitiesPage;
