import { toast } from "react-toastify";

const options = { position: "top-center" };

export const notifySuccess = (message) => toast.success(message, options);
export const notifyError = (message) => toast.error(message, options);
