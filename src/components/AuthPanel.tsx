import { LogOut, Mail } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAuth } from "../providers/AuthProvider";

export const AuthPanel = () => {
  const { configured, loading, user, signInWithEmail, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await signInWithEmail(email);
    setMessage(result.error ?? "Check your email for the sign-in link.");
  };

  if (loading) return <span className="auth-note">Checking session...</span>;

  if (!configured) {
    return <span className="auth-note">Local preview</span>;
  }

  if (user) {
    return (
      <div className="auth-user">
        <span>{user.email}</span>
        <button className="icon-text-button" onClick={() => void signOut()}>
          <LogOut aria-hidden="true" size={16} />
          Sign out
        </button>
      </div>
    );
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        required
      />
      <button className="icon-text-button" type="submit">
        <Mail aria-hidden="true" size={16} />
        Sign in
      </button>
      {message ? <span className="auth-message">{message}</span> : null}
    </form>
  );
};
