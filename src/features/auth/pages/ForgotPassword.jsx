import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";

const ForgotPassword = ({ onSubmit, loading = false }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError("Enter the email address associated with your account.");
      return;
    }
    if (typeof onSubmit !== "function") {
      setError("Password reset is not configured yet.");
      return;
    }
    try {
      await onSubmit({ email: email.trim() });
      setSent(true);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to send reset instructions. Please try again.");
    }
  };

  return (
    <AuthLayout
      title={sent ? "Check your inbox" : "Forgot your password?"}
      description={sent ? "If an account exists for that address, password reset instructions will be sent." : "Enter your account email and we'll help you reset your password."}
      footer={<>Remembered your password? <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">Back to sign in</Link></>}
    >
      {sent ? (
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <MailCheck size={28} />
          </div>
          <p className="text-sm text-slate-600">Please check your email for the next steps. You can close this page after requesting the reset.</p>
          <Link to="/login" className="mt-6 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700">Return to sign in</Link>
        </div>
      ) : (
        <AuthForm
          values={{ email }}
          onChange={(_, value) => { setEmail(value); setError(""); }}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Send reset instructions"
          fields={[
            { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email", required: true },
          ]}
        >
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </AuthForm>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
