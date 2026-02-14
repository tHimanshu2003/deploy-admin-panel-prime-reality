import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { login } from "../services/authService.js";
import { validateEmail, validatePassword } from "../utils/validators.js";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Login = () => {
  const { loginUser } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }

    if (!validatePassword(password)) {
      showToast("Password is required", "error");
      return;
    }

    setLoading(true);

    try {
      const response = await login(email.trim(), password);

      if (response.success) {
        loginUser();
        showToast("Login successful", "success");
      } else {
        showToast("Invalid credentials", "error");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message || "Unable to login. Please try again.";
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-slate-900">
            Admin Login
          </h1>
          <p className="text-sm text-slate-600">
            Sign in to manage your content
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            required
            disabled={loading}
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            disabled={loading}
          />
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            className="w-full"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
