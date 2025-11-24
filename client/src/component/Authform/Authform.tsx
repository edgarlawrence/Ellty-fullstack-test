import type React from "react";
import type { AuthState } from "../../model/Auth";

export interface AuthFormProps {
  auth: AuthState;
  mode: "login" | "register";
  username: string;
  password: string;
  error?: string | null;

  onChangeMode: (mode: "login" | "register") => void;
  onChangeUsername: (value: string) => void;
  onChangePassword: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onLogout: () => void;
}

function AuthForm({
  auth,
  mode,
  username,
  password,
  error,
  onChangeMode,
  onChangeUsername,
  onChangePassword,
  onSubmit,
  onLogout,
}: AuthFormProps) {
  if (auth.token) {
    return (
      <div>
        Logged in as <strong>{auth.username}</strong>{" "}
        <button onClick={onLogout}>Logout</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <h3>{mode === "login" ? "Login" : "Register"}</h3>

      <div style={{ marginBottom: 8 }}>
        <button
          type="button"
          onClick={() => onChangeMode("login")}
          disabled={mode === "login"}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => onChangeMode("register")}
          disabled={mode === "register"}
          style={{ marginLeft: 8 }}
        >
          Register
        </button>
      </div>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => onChangeUsername(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => onChangePassword(e.target.value)}
      />

      <button type="submit" style={{ display: "block", marginTop: 8 }}>
        {mode === "login" ? "Login" : "Register"}
      </button>

      {error && (
        <div style={{ color: "red", marginTop: 4, fontSize: 12 }}>{error}</div>
      )}
    </form>
  );
}

export default AuthForm;
