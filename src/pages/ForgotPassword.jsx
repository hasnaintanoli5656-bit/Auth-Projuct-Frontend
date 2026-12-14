import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ErrorBanner from "../components/ui/ErrorBanner";
import { authApi } from "../api/services";
import { useToast } from "../context/ToastContext";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: "", code: "", newPassword: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const run = async (fn) => {
    setLoading(true);
    setError("");
    try { await fn(); } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const sendCode = (e) => {
    e.preventDefault();
    if (!form.email) return setError("Enter your email.");
    run(async () => {
      await authApi.forgotPassword({ email: form.email.trim() });
      toast.success("Reset code sent. Check your inbox.");
      setStep(2);
    });
  };

  const reset = (e) => {
    e.preventDefault();
    if (!form.code || !form.newPassword) return setError("Fill in all fields.");
    if (form.newPassword !== form.confirm) return setError("Passwords don’t match.");
    run(async () => {
      await authApi.resetPassword({
        email: form.email.trim(),
        password: form.code.trim().toLowerCase(),
        newPassword: form.newPassword,
        confirmpassword: form.confirm,
      });
      toast.success("Password updated. Log in with your new password.");
      navigate("/login");
    });
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle={step === 1 ? "Enter your email and we’ll send you a reset code." : `Enter the code we sent to ${form.email}.`}
      footer={<Link to="/login">Back to log in</Link>}
    >
      {step === 1 ? (
        <form onSubmit={sendCode} noValidate>
          <ErrorBanner message={error} />
          <Input label="Email" type="email" value={form.email} onChange={set("email")} />
          <Button type="submit" loading={loading} className="btn-block">Send reset code</Button>
        </form>
      ) : (
        <form onSubmit={reset} noValidate>
          <ErrorBanner message={error} />
          <Input label="Reset code" value={form.code} onChange={set("code")} maxLength={6} className="otp" />
          <Input label="New password" type="password" value={form.newPassword} onChange={set("newPassword")} autoComplete="new-password" />
          <Input label="Confirm new password" type="password" value={form.confirm} onChange={set("confirm")} autoComplete="new-password" />
          <Button type="submit" loading={loading} className="btn-block">Update password</Button>
          <Button type="button" variant="ghost" className="btn-block" onClick={() => setStep(1)}>Use a different email</Button>
        </form>
      )}
    </AuthLayout>
  );
}
