import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../../shared/api/httpClient";
import { notifyError, notifySuccess } from "../../../shared/lib/notify";
import { login } from "../data/authApi";
import { AUTH_QUERY_KEY } from "./useAuth";

export const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
      notifySuccess("Logged in successfully!");
      navigate("/");
    },
    onError: (error) => notifyError(getErrorMessage(error, "Login failed")),
  });
};
