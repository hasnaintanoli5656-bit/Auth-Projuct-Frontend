import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ErrorBanner from "../components/ui/ErrorBanner";
import { authApi } from "../api/services";
import { useToast } from "../context/ToastContext";

export default function Signup() {
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.username.trim().length < 3) errs.username = "Username needs at least 3 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.password.length < 6) errs.password = "Use at least 6 characters.";
    if (form.confirm !== form.password) errs.confirm = "Passwords don’t match.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setError("");
    try {
      // role is intentionally NOT sent — admins are promoted in the database
      await authApi.signup({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      toast.success("Account created. Check your email for the code.");
      navigate(`/verify-otp?email=${encodeURIComponent(form.email.trim())}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="We’ll email you a code to confirm your address." footer={<>Already registered? <Link to="/login">Log in</Link></>}>
      <form onSubmit={submit} noValidate>
        <ErrorBanner message={error} />
        <Input label="Username" value={form.username} onChange={set("username")} error={errors.username} autoComplete="username" />
        <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
        <Input label="Password" type="password" value={form.password} onChange={set("password")} error={errors.password} autoComplete="new-password" />
        <Input label="Confirm password" type="password" value={form.confirm} onChange={set("confirm")} error={errors.confirm} autoComplete="new-password" />
        <Button type="submit" loading={loading} className="btn-block">Create account</Button>
      </form>
    </AuthLayout>
  );
}
