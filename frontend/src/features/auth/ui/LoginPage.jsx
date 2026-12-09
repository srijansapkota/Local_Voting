import { useState } from "react";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import AuthCard from "./AuthCard";
import AuthField from "./AuthField";
import AuthSubmitButton from "./AuthSubmitButton";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    login.mutate({ email, password });
  };

  return (
    <AuthCard
      title="Login to your account"
      subtitle="Enter your email below to login to your account"
      footerText="Don't have an account?"
      footerLinkTo="/signup"
      footerLinkLabel="Sign up"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AuthField
          id="email"
          label="Email"
          type="email"
          placeholder="m@example.com"
          textColor="text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          textColor="text-black"
          labelAside={
            <Link to="#" className="text-xs text-zinc-400 hover:underline">
              Forgot your password?
            </Link>
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <AuthSubmitButton>Login</AuthSubmitButton>
      </form>
    </AuthCard>
  );
};

export default LoginPage;
