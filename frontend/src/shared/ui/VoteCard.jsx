import { ThumbsDown, ThumbsUp } from "lucide-react";
import { getVoteStats } from "../lib/voteStats";

const BUTTON = "flex items-center gap-1 px-3 py-1 text-sm mt-2 rounded-xl text-white";

const VoteCard = ({
  image,
  imageAlt,
  item,
  positiveKey,
  negativeKey,
  positiveType,
  negativeType,
  isVoting,
  onVote,
  className = "max-w-sm h-[420px]",
  children,
}) => {
  const positive = item[positiveKey] ?? 0;
  const negative = item[negativeKey] ?? 0;
  const { positivePercentage, negativePercentage } = getVoteStats(positive, negative);
  const votedPositive = item.voteType === positiveType;

  return (
    <div
      className={`w-full ${className} flex flex-col mx-auto rounded-lg overflow-hidden shadow-md border border-gray-200 bg-zinc-900 mt-4`}
    >
      {image ? (
        <img
          src={image}
          alt={imageAlt}
          width={320}
          className="w-full h-56 object-cover rounded-t-lg border-b border-gray-200 shadow-sm"
        />
      ) : (
        <div className="w-full h-56 bg-gray-700 flex items-center justify-center">
          <span className="text-white">No Image Available</span>
        </div>
      )}

      <div className="flex-1 flex flex-col px-4 py-3 bg-black">
        {children}

        <div className="flex justify-center gap-3 mt-2 mb-2">
          {!item.hasVoted ? (
            <>
              <button
                className={`${BUTTON} bg-green-600 hover:bg-green-700`}
                onClick={() => onVote(positiveType)}
                disabled={isVoting}
              >
                <ThumbsUp className="w-4 h-4" /> Thumbs Up
              </button>
              <button
                className={`${BUTTON} bg-red-600 hover:bg-red-900`}
                onClick={() => onVote(negativeType)}
                disabled={isVoting}
              >
                <ThumbsDown className="w-4 h-4" /> Thumbs Down
              </button>
            </>
          ) : (
            <div
              className={`text-center font-bold ${
                votedPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {votedPositive ? "You've Upvoted!" : "You've Downvoted!"}
            </div>
          )}
        </div>

        <div className="mt-auto">
          <div className="mb-1 flex h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="bg-green-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${positivePercentage}%` }}
            />
            <div
              className="bg-red-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${negativePercentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="text-green-600 font-medium">
              {Math.round(positivePercentage)}% ({positive})
            </div>
            <div className="text-red-600 font-medium">
              {Math.round(negativePercentage)}% ({negative})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoteCard;
