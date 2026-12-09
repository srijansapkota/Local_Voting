export const getVoteStats = (positive = 0, negative = 0) => {
  const total = positive + negative;
  if (total === 0) return { positivePercentage: 0, negativePercentage: 0 };

  return {
    positivePercentage: (positive / total) * 100,
    negativePercentage: (negative / total) * 100,
  };
};
