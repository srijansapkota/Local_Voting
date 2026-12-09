import CardGridPage from "../../../shared/ui/CardGridPage";
import { useMembers } from "../hooks/useMembers";
import MemberCard from "./MemberCard";

const MembersPage = () => {
  const { items, isLoading, error, vote, isVoting } = useMembers();

  return (
    <CardGridPage
      title="How's your experience with your college representatives?"
      headingClassName="mt-6"
      isLoading={isLoading}
      error={error}
    >
      {items.map((member) => (
        <MemberCard
          key={member.id}
          member={member}
          isVoting={isVoting(member.id)}
          onVote={(type) => vote(member, type)}
        />
      ))}
    </CardGridPage>
  );
};

export default MembersPage;
