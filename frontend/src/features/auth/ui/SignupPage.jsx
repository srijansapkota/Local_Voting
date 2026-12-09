import { useState } from "react";
import { notifyError } from "../../../shared/lib/notify";
import { useSignup } from "../hooks/useSignup";
import AuthCard from "./AuthCard";
import AuthField from "./AuthField";
import AuthSubmitButton from "./AuthSubmitButton";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const signup = useSignup();
  const loading = signup.isPending;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      notifyError("Passwords do not match");
      return;
    }
    signup.mutate({ name, email, password });
  };

  return (
    <AuthCard
      title="Sign Up"
      subtitle="Create your account to get started"
      footerText="Already have an account?"
      footerLinkTo="/login"
      footerLinkLabel="Login"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AuthField
          id="name"
          label="Name"
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
        />
        <AuthField
          id="email"
          label="Email"
          type="email"
          placeholder="m@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />
        <AuthField
          id="confirm-password"
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
        />
        <AuthSubmitButton isDisabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </AuthSubmitButton>
      </form>
    </AuthCard>
  );
};

export default SignupPage;
