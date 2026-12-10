import { http } from "../../../shared/api/httpClient";

export const getAuthStatus = () => http.get("/auth/status").then((res) => res.data);
export const login = (credentials) => http.post("/auth/login", credentials);
export const signup = (details) => http.post("/auth/signup", details);
export const logout = () => http.post("/auth/logout");
