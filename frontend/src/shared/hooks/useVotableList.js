import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { getErrorMessage } from "../api/httpClient";
import { castVote, getItems } from "../api/votesApi";
import { notifyError } from "../lib/notify";

export const useVotableList = (category, ids) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();
  const queryKey = [category];

  const { data: items = [], isLoading, error } = useQuery({
    queryKey,
    queryFn: () => getItems(category, ids),
  });

  const voteMutation = useMutation({
    mutationFn: ({ id, type }) => castVote(category, id, type),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKey, (current = []) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );
    },
    onError: (err) => {
      if (err.response?.status === 401) {
        navigate("/login", { state: { message: "Please login to vote." } });
        return;
      }
      notifyError(getErrorMessage(err, "Failed to submit vote"));
    },
  });

  const vote = (item, type) => {
    if (!isAuthenticated) {
      navigate("/login", { state: { message: "Please login to vote" } });
      return;
    }
    if (item.hasVoted) return;
    voteMutation.mutate({ id: item.id, type });
  };

  return {
    items,
    isLoading,
    error: error ? getErrorMessage(error, "Failed to load data") : null,
    vote,
    isVoting: (id) => voteMutation.isPending && voteMutation.variables?.id === id,
  };
};
