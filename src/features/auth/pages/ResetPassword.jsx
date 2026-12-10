import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";
import PasswordInput from "../components/PasswordInput";

const ResetPassword = ({ onResetPassword, loading = false }) => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [values, setValues] = useState({ password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const updateValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = async () => {
    if (!token) {
      setError("The reset link is missing its token. Request a new password reset link.");
      return;
    }
    if (values.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (values.password !== values.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!onResetPassword) {
      setError("Connect the password reset handler to enable this action.");
      return;
    }
    await onResetPassword({ token, password: values.password });
    setSuccess(true);
    setError("");
  };

  return (
    <AuthLayout
      title="Set a new password"
      description="Choose a strong password for your CodeArena account."
      footer={<>Return to <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">sign in</Link></>}
    >
      {success ? (
        <div className="text-center">
          <p className="text-sm text-emerald-700">Your password reset request was completed.</p>
          <Link to="/login" className="mt-5 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700">Continue to sign in</Link>
        </div>
      ) : (
        <AuthForm
          values={values}
          onChange={updateValue}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Update password"
        >
          <PasswordInput
            name="password"
            label="New password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            required
            value={values.password}
            onChange={(event) => updateValue("password", event.target.value)}
          />
          <PasswordInput
            name="confirmPassword"
            label="Confirm new password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
            value={values.confirmPassword}
            onChange={(event) => updateValue("confirmPassword", event.target.value)}
          />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </AuthForm>
      )}
    </AuthLayout>
  );
};

export default ResetPassword;
