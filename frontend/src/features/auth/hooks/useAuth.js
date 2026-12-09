import { useQuery } from "@tanstack/react-query";
import { getAuthStatus } from "../data/authApi";

export const AUTH_QUERY_KEY = ["auth"];

export const useAuth = () => {
  const { data, isLoading } = useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: getAuthStatus,
  });

  return {
    user: data?.authenticated ? data.user : null,
    isAuthenticated: !!data?.authenticated,
    isLoading,
  };
};
