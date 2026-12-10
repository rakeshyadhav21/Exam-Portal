import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";
import PasswordInput from "../components/PasswordInput";

const Login = ({ onLogin, loading = false }) => {
  const [values, setValues] = useState({ email: "", password: "", rememberMe: true });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const updateValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = async (formValues) => {
    if (!formValues.email.trim() || !formValues.password) {
      setError("Enter your email address and password.");
      return;
    }
    if (typeof onLogin !== "function") {
      setError("Sign in is not configured yet.");
      return;
    }
    try {
      const result = await onLogin(formValues);
      const role = String(result?.user?.role || "").toLowerCase().replaceAll(" ", "_");
      const destination = role === "admin" ? "/admin" : ["examiner", "instructor"].includes(role) ? "/examiner" : "/student";
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Check your credentials and try again.");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to continue to your CodeArena account."
      footer={<>Don't have an account? <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">Create account</Link></>}
    >
      <AuthForm
        values={values}
        onChange={updateValue}
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Sign in"
        fields={[
          { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email", required: true },
        ]}
      >
        <PasswordInput
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          value={values.password}
          onChange={(event) => updateValue("password", event.target.value)}
        />
        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={values.rememberMe}
              onChange={(event) => updateValue("rememberMe", event.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-blue-600 hover:text-blue-700">
            Forgot password?
          </Link>
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </AuthForm>
    </AuthLayout>
  );
};

export default Login;
