import axios from "axios";

export const http = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export const getErrorMessage = (error, fallback) =>
  error.response?.data?.error ?? fallback;
