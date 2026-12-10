import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";
import PasswordInput from "../components/PasswordInput";

const Register = ({ onRegister, loading = false }) => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const updateValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = async (formValues) => {
    if (!formValues.name.trim() || !formValues.email.trim() || !formValues.password) {
      setError("Complete all required fields.");
      return;
    }
    if (formValues.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (formValues.password !== formValues.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (typeof onRegister !== "function") {
      setError("Account registration is not configured yet.");
      return;
    }
    try {
      await onRegister({
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        password: formValues.password,
        role: formValues.role,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Unable to create your account. Please try again.");
    }
  };

  return (
    <AuthLayout
      title={success ? "Account request received" : "Create your account"}
      description={success ? "Your account was created or submitted for verification. Sign in when your account is ready." : "Join CodeArena to participate in online examinations and coding assessments."}
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">Sign in</Link></>}
    >
      {success ? (
        <div className="text-center">
          <p role="status" className="text-sm text-emerald-700">Registration completed successfully.</p>
          <button type="button" onClick={() => navigate("/login")} className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700">Continue to sign in</button>
        </div>
      ) : (
        <AuthForm
          values={values}
          onChange={updateValue}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Create account"
          fields={[
            { name: "name", label: "Full name", placeholder: "Enter your full name", autoComplete: "name", required: true },
            { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email", required: true },
          ]}
        >
          <div>
            <label htmlFor="role" className="mb-1.5 block text-sm font-medium text-slate-700">Account type</label>
            <select
              id="role"
              value={values.role}
              onChange={(event) => updateValue("role", event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="student">Student / Candidate</option>
              <option value="examiner">Examiner / Instructor</option>
            </select>
            <p className="mt-1.5 text-xs text-slate-500">The server must validate role assignment. Administrator roles must never be granted by client input.</p>
          </div>
          <PasswordInput name="password" label="Password" placeholder="At least 8 characters" autoComplete="new-password" required value={values.password} onChange={(event) => updateValue("password", event.target.value)} />
          <PasswordInput name="confirmPassword" label="Confirm password" placeholder="Re-enter your password" autoComplete="new-password" required value={values.confirmPassword} onChange={(event) => updateValue("confirmPassword", event.target.value)} />
          <label className="flex items-start gap-2 text-xs leading-5 text-slate-500">
            <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
            I agree to the platform terms and privacy policy.
          </label>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </AuthForm>
      )}
    </AuthLayout>
  );
};

export default Register;
