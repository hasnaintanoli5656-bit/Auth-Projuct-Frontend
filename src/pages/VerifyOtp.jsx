import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ErrorBanner from "../components/ui/ErrorBanner";
import { authApi } from "../api/services";
import { useToast } from "../context/ToastContext";

export default function VerifyOtp() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState(params.get("email") || "");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !otp) return setError("Enter your email and the 6-character code.");
    setLoading(true);
    setError("");
    try {
      await authApi.verifyOtp({ email: email.trim(), otp: otp.trim().toLowerCase() });
      toast.success("Email verified. You can log in now.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (!email) return setError("Enter your email first.");
    try {
      await authApi.resendOtp({ email: email.trim() });
      toast.success("A new code is on its way.");
      setCooldown(30);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout title="Verify your email" subtitle="Enter the 6-character code we sent you. It expires in 5 minutes." footer={<Link to="/login">Back to log in</Link>}>
      <form onSubmit={submit} noValidate>
        <ErrorBanner message={error} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Code" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} className="otp" autoComplete="one-time-code" />
        <Button type="submit" loading={loading} className="btn-block">Verify email</Button>
        <Button type="button" variant="ghost" className="btn-block" disabled={cooldown > 0} onClick={resend}>
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </Button>
      </form>
    </AuthLayout>
  );
}
