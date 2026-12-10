import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../../shared/api/httpClient";
import { notifyError, notifySuccess } from "../../../shared/lib/notify";
import { signup } from "../data/authApi";

export const useSignup = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signup,
    onSuccess: () => {
      notifySuccess("Account created!");
      navigate("/login");
    },
    onError: (error) => notifyError(getErrorMessage(error, "Network error")),
  });
};
