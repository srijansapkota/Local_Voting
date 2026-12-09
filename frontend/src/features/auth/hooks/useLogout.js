import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../data/authApi";
import { AUTH_QUERY_KEY } from "./useAuth";

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () =>
      queryClient.setQueryData(AUTH_QUERY_KEY, { authenticated: false, user: null }),
    onError: (error) => console.error("Logout error:", error),
  });
};
